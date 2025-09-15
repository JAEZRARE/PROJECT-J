"""
Timeline Service - Algoritmo personalizado de relevância musical
Implementa paginação eficiente, cache Redis e sistema de scoring inteligente
"""
import redis
import json
from datetime import datetime, timedelta
from typing import List, Dict, Optional
from pymongo import MongoClient
from bson import ObjectId
import os
import math

class TimelineService:
    def __init__(self):
        self.redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
        self.cache_ttl = 300  # 5 minutos
        
    def calculate_relevance_score(self, post: Dict, user_profile: Dict) -> float:
        """
        Algoritmo personalizado de relevância musical
        Considera: engajamento, recência, gênero, localização, histórico
        """
        now = datetime.utcnow()
        post_time = post.get('created_at', now)
        
        if isinstance(post_time, str):
            post_time = datetime.fromisoformat(post_time.replace('Z', '+00:00'))
        
        # 1. Score de Engajamento (40% do peso)
        likes = post.get('engagement', {}).get('likes', 0)
        comments = post.get('engagement', {}).get('comments', 0)
        shares = post.get('engagement', {}).get('shares', 0)
        plays = post.get('engagement', {}).get('plays', 0)
        
        engagement_score = (likes * 2) + (comments * 3) + (shares * 5) + (plays * 0.1)
        normalized_engagement = min(100, engagement_score / 10)  # Normalizar para 0-100
        
        # 2. Score de Recência (25% do peso)
        hours_since_post = (now - post_time).total_seconds() / 3600
        recency_score = max(0, 100 - (hours_since_post * 2))  # Decai 2 pontos por hora
        
        # 3. Score de Compatibilidade de Gênero (15% do peso)
        post_genre = post.get('genre', '').lower()
        user_preferences = user_profile.get('preferred_genres', [])
        user_preferences_lower = [g.lower() for g in user_preferences]
        
        if post_genre in user_preferences_lower:
            genre_score = 100
        elif any(genre in post_genre for genre in user_preferences_lower):
            genre_score = 75
        else:
            # Score baseado na popularidade geral do gênero
            genre_popularity = self.get_genre_popularity(post_genre)
            genre_score = genre_popularity
        
        # 4. Score de Localização (10% do peso)
        post_location = post.get('location', '').lower()
        user_location = user_profile.get('location', '').lower()
        
        if post_location and user_location:
            if post_location == user_location:
                location_score = 100
            elif any(word in user_location for word in post_location.split()):
                location_score = 75
            else:
                location_score = 50
        else:
            location_score = 50  # Score neutro se localização não disponível
        
        # 5. Score de Histórico de Interação (10% do peso)
        post_author_id = str(post.get('user_id', ''))
        user_interactions = user_profile.get('interactions', {})
        
        if post_author_id in user_interactions:
            interaction_history = user_interactions[post_author_id]
            interaction_score = min(100, interaction_history.get('score', 0))
        else:
            interaction_score = 50  # Score neutro para usuários desconhecidos
        
        # Cálculo final com pesos
        final_score = (
            (normalized_engagement * 0.40) +
            (recency_score * 0.25) +
            (genre_score * 0.15) +
            (location_score * 0.10) +
            (interaction_score * 0.10)
        )
        
        # Aplicar boost para posts de alta qualidade
        if post.get('type') == 'collaboration' and post.get('budget'):
            final_score *= 1.1  # 10% boost para colaborações com orçamento
        
        if post.get('user', {}).get('verified'):
            final_score *= 1.05  # 5% boost para usuários verificados
        
        if post.get('user', {}).get('tier') == 'premium':
            final_score *= 1.08  # 8% boost para usuários premium
        
        return round(final_score, 2)
    
    def get_genre_popularity(self, genre: str) -> float:
        """
        Retorna score de popularidade do gênero baseado em dados globais
        """
        genre_scores = {
            'trap': 95, 'hip-hop': 90, 'pop': 85, 'electronic': 80,
            'r&b': 75, 'rock': 70, 'reggae': 65, 'jazz': 60,
            'classical': 55, 'country': 50, 'folk': 45,
            'techno': 82, 'house': 78, 'dubstep': 70,
            'funk': 68, 'soul': 65, 'blues': 60,
            'sertanejo': 85, 'mpb': 70, 'samba': 65,
            'bossa nova': 60, 'forró': 55
        }
        
        return genre_scores.get(genre.lower(), 50)  # Score padrão 50
    
    async def get_timeline_posts(self, user_id: str, page: int = 1, limit: int = 10, 
                                 user_profile: Optional[Dict] = None) -> Dict:
        """
        Retorna posts do timeline com algoritmo de relevância
        Implementa cache Redis e paginação eficiente
        """
        cache_key = f"timeline:{user_id}:page:{page}:limit:{limit}"
        
        # Tentar buscar do cache primeiro
        cached_result = self.redis_client.get(cache_key)
        if cached_result:
            return json.loads(cached_result)
        
        try:
            # Buscar posts do MongoDB
            posts = await self.fetch_posts_from_db(page, limit)
            
            # Se não temos perfil do usuário, buscar
            if not user_profile:
                user_profile = await self.get_user_profile(user_id)
            
            # Calcular score de relevância para cada post
            scored_posts = []
            for post in posts:
                relevance_score = self.calculate_relevance_score(post, user_profile)
                post['relevance_score'] = relevance_score
                scored_posts.append(post)
            
            # Ordenar por relevância (maior score primeiro)
            scored_posts.sort(key=lambda x: x['relevance_score'], reverse=True)
            
            # Preparar resposta
            result = {
                'posts': scored_posts,
                'page': page,
                'limit': limit,
                'total_posts': len(scored_posts),
                'has_more': len(scored_posts) == limit,
                'algorithm_version': '1.0',
                'cache_status': 'miss'
            }
            
            # Salvar no cache
            self.redis_client.setex(
                cache_key, 
                self.cache_ttl, 
                json.dumps(result, default=str)
            )
            
            return result
            
        except Exception as e:
            print(f"Erro ao buscar timeline: {e}")
            return {
                'posts': [],
                'error': str(e),
                'page': page,
                'limit': limit
            }
    
    async def fetch_posts_from_db(self, page: int, limit: int) -> List[Dict]:
        """
        Busca posts do MongoDB com paginação eficiente
        """
        # Mock data para demonstração - em produção seria uma query real
        mock_posts = [
            {
                '_id': ObjectId(),
                'user_id': 'user_1',
                'type': 'track',
                'content': {
                    'title': 'Novo Beat Trap',
                    'description': 'Beat insano de trap!',
                    'duration': '2:34',
                    'bpm': 140,
                    'key': 'Am',
                    'genre': 'Trap'
                },
                'user': {
                    'name': 'Carlos Rodriguez',
                    'username': '@carlosbeats',
                    'verified': True,
                    'tier': 'premium',
                    'location': 'São Paulo, Brasil'
                },
                'engagement': {
                    'likes': 1247,
                    'comments': 89,
                    'shares': 45,
                    'plays': 3420
                },
                'genre': 'trap',
                'location': 'São Paulo, Brasil',
                'created_at': datetime.utcnow() - timedelta(hours=2)
            },
            {
                '_id': ObjectId(),
                'user_id': 'user_2',
                'type': 'collaboration',
                'content': {
                    'title': 'Procuro Produtor',
                    'description': 'Preciso de produtor para R&B',
                    'budget': 'R$ 3.000',
                    'deadline': '15 dias',
                    'genre': 'R&B'
                },
                'user': {
                    'name': 'Maria Santos',
                    'username': '@mariavocals',
                    'verified': True,
                    'tier': 'premium',
                    'location': 'Rio de Janeiro, Brasil'
                },
                'engagement': {
                    'likes': 892,
                    'comments': 156,
                    'shares': 78,
                    'applications': 23
                },
                'genre': 'r&b',
                'location': 'Rio de Janeiro, Brasil',
                'created_at': datetime.utcnow() - timedelta(hours=4)
            },
            {
                '_id': ObjectId(),
                'user_id': 'user_3',
                'type': 'live_session',
                'content': {
                    'title': 'Live Tech House',
                    'description': 'Set ao vivo de tech house',
                    'is_live': True,
                    'viewer_count': 234,
                    'genre': 'Tech House'
                },
                'user': {
                    'name': 'DJ Lucas',
                    'username': '@djlucastech',
                    'verified': False,
                    'tier': 'basic',
                    'location': 'Belo Horizonte, Brasil'
                },
                'engagement': {
                    'likes': 567,
                    'comments': 234,
                    'shares': 89,
                    'current_viewers': 234
                },
                'genre': 'electronic',
                'location': 'Belo Horizonte, Brasil',
                'created_at': datetime.utcnow() - timedelta(minutes=30)
            }
        ]
        
        # Simular paginação
        start_index = (page - 1) * limit
        end_index = start_index + limit
        
        return mock_posts[start_index:end_index]
    
    async def get_user_profile(self, user_id: str) -> Dict:
        """
        Busca perfil do usuário para personalização do algoritmo
        """
        # Mock profile - em produção seria busca real no MongoDB
        return {
            'user_id': user_id,
            'preferred_genres': ['trap', 'hip-hop', 'electronic'],
            'location': 'São Paulo, Brasil',
            'interactions': {
                'user_1': {'score': 85, 'last_interaction': datetime.utcnow()},
                'user_2': {'score': 70, 'last_interaction': datetime.utcnow() - timedelta(days=2)}
            },
            'engagement_patterns': {
                'most_active_hours': [19, 20, 21, 22],  # 19h-22h
                'preferred_post_types': ['track', 'collaboration'],
                'average_session_duration': 25  # minutos
            }
        }
    
    async def update_interaction(self, user_id: str, target_user_id: str, 
                                interaction_type: str, weight: float = 1.0):
        """
        Atualiza histórico de interação para melhorar algoritmo
        """
        cache_key = f"interaction:{user_id}:{target_user_id}"
        
        try:
            # Score baseado no tipo de interação
            interaction_scores = {
                'like': 1,
                'comment': 3,
                'share': 5,
                'follow': 10,
                'collaborate': 15,
                'message': 8
            }
            
            score_increase = interaction_scores.get(interaction_type, 1) * weight
            
            # Atualizar no cache temporário
            current_score = float(self.redis_client.get(cache_key) or 0)
            new_score = min(100, current_score + score_increase)  # Cap em 100
            
            self.redis_client.setex(cache_key, 86400, str(new_score))  # 24h TTL
            
            return {'success': True, 'new_score': new_score}
            
        except Exception as e:
            print(f"Erro ao atualizar interação: {e}")
            return {'success': False, 'error': str(e)}
    
    async def get_trending_topics(self, limit: int = 10) -> List[Dict]:
        """
        Retorna tópicos em alta baseado em engajamento recente
        """
        cache_key = "trending_topics"
        
        cached_topics = self.redis_client.get(cache_key)
        if cached_topics:
            return json.loads(cached_topics)
        
        # Mock trending topics - em produção seria análise real
        trending = [
            {
                'tag': '#trapbrasil',
                'posts_count': 1247,
                'engagement_score': 8950,
                'growth_rate': 25.5
            },
            {
                'tag': '#producer',
                'posts_count': 892,
                'engagement_score': 6730,
                'growth_rate': 18.2
            },
            {
                'tag': '#collaboration',
                'posts_count': 567,
                'engagement_score': 4320,
                'growth_rate': 32.1
            }
        ]
        
        # Cache por 15 minutos
        self.redis_client.setex(cache_key, 900, json.dumps(trending))
        
        return trending[:limit]
    
    def clear_user_cache(self, user_id: str):
        """
        Limpa cache do usuário quando necessário
        """
        pattern = f"timeline:{user_id}:*"
        keys = self.redis_client.keys(pattern)
        if keys:
            self.redis_client.delete(*keys)
        
        return len(keys)