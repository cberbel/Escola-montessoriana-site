// GERADO por gera.py (Documents/Montessori - Obras gratuitas/07 - Artigos comentados (blog)). Não editar à mão.
import { lazy } from 'react';
import type React from 'react';

/** slug -> artigo carregado sob demanda (um chunk por artigo). */
export const montessoriComponents: Record<string, React.ComponentType> = {
  'epigrafes-de-montessori': lazy(() => import('./artigos/epigrafes-de-montessori')),
  'montessori-o-instinto-de-posse': lazy(() => import('./artigos/montessori-o-instinto-de-posse')),
  'montessori-o-trabalho-da-crianca': lazy(() => import('./artigos/montessori-o-trabalho-da-crianca')),
  'montessori-perguntas-e-respostas': lazy(() => import('./artigos/montessori-perguntas-e-respostas')),
  'montessori-a-nova-professora': lazy(() => import('./artigos/montessori-a-nova-professora')),
  'montessori-o-ambiente-da-crianca': lazy(() => import('./artigos/montessori-o-ambiente-da-crianca')),
  'montessori-generalidades-sobre-o-meu-metodo': lazy(() => import('./artigos/montessori-generalidades-sobre-o-meu-metodo')),
  'montessori-periodos-sensiveis': lazy(() => import('./artigos/montessori-periodos-sensiveis')),
  'montessori-a-crianca-pequena-construtora-da-inteligencia': lazy(() => import('./artigos/montessori-a-crianca-pequena-construtora-da-inteligencia')),
  'montessori-o-renascimento': lazy(() => import('./artigos/montessori-o-renascimento')),
  'montessori-sobre-a-disciplina': lazy(() => import('./artigos/montessori-sobre-a-disciplina')),
  'montessori-os-desvios-da-crianca': lazy(() => import('./artigos/montessori-os-desvios-da-crianca')),
  'montessori-o-estudo-das-criancas-bem-pequenas': lazy(() => import('./artigos/montessori-o-estudo-das-criancas-bem-pequenas')),
  'montessori-o-chamado': lazy(() => import('./artigos/montessori-o-chamado')),
  'montessori-o-carater-da-crianca': lazy(() => import('./artigos/montessori-o-carater-da-crianca')),
  'montessori-a-crianca-pequena-construtora-da-independencia': lazy(() => import('./artigos/montessori-a-crianca-pequena-construtora-da-independencia')),
  'montessori-desvio-e-normalizacao': lazy(() => import('./artigos/montessori-desvio-e-normalizacao')),
  'montessori-como-recebemos-a-crianca-na-vida': lazy(() => import('./artigos/montessori-como-recebemos-a-crianca-na-vida')),
  'montessori-encontrei-ouro-em-vez-de-trigo': lazy(() => import('./artigos/montessori-encontrei-ouro-em-vez-de-trigo')),
};
