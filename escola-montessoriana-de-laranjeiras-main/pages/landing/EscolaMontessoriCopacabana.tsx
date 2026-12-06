import React from 'react';
import { Link } from 'react-router-dom';
import { LandingHero, LandingSection, LandingCTA, LandingImage, Highlight, Bullets, P, FAQ, usePageMeta } from '../../components/landing/Landing';
import { faqEscolaMontessoriCopacabana } from './faqs';

/**
 * Página de SEO local para "escola montessori copacabana" (pedido do Claudio em
 * 06/12/2026, depois da medição de 04/12: no mapa do Google a escola já era a 1ª
 * nessa busca, mas não havia página). Mesma regra das páginas de Flamengo e
 * Botafogo: a escola NÃO fica em Copacabana e a página diz isso na primeira
 * linha. Mira só a busca por Montessori — "creche copacabana" não vale disputar:
 * quem procura creche no bairro quer ir a pé, e as escolas de lá têm dezenas de
 * avaliações.
 *
 * Tempos do Google Maps, partida segunda 7h45 (medidos em 06/12/2026):
 * Rua Belfort Roxo, 100 → 5,8 km / 12–28 min pela Rua das Laranjeiras;
 * Rua Siqueira Campos, 100 → 7,1 km / 12–28 min pelo Túnel Rebouças;
 * Rua Francisco Sá, 20 (Posto 6) → 8,2 km / 14–35 min pela Epitácio Pessoa e
 * Rebouças; metrô Siqueira Campos → Largo do Machado + ônibus 422 → 22–23 min.
 * A tabela do post /blog/erro-escolher-escola-perto-de-casa é fora do pico
 * (Belfort Roxo 15–20 min) — os dois números convivem porque cada um diz o horário.
 * Mexeu num número? Mexer também em faqEscolaMontessoriCopacabana e no llms.txt.
 */
const linkCls = 'text-montessori-green font-semibold underline hover:no-underline';

export const EscolaMontessoriCopacabana: React.FC = () => {
  usePageMeta(
    'Escola Montessori perto de Copacabana | Escola Montessoriana',
    'Escola Montessori do berçário ao Fundamental no início do Cosme Velho: de Copacabana, 12 a 28 minutos de carro às 7h45 ou 23 minutos de metrô e ônibus 422.'
  );

  return (
    <div className="bg-white">
      <LandingHero
        eyebrow="Para famílias de Copacabana"
        title="Escola Montessori perto de Copacabana"
        subtitle="Não ficamos em Copacabana: ficamos no início do Cosme Velho, na Rua das Laranjeiras, 540. Para quem procura Montessori de verdade, do berçário ao Ensino Fundamental, estes são os caminhos e os tempos reais."
      />

      <LandingSection heading="Onde fica a escola" className="pt-10 sm:pt-14">
        <P>
          A escola fica na <strong>Rua das Laranjeiras, 540 (fundos)</strong>, no último trecho da rua, onde Laranjeiras
          encontra o Cosme Velho. De Copacabana, são de 6 a 8 km, e o melhor caminho depende de que ponta do bairro
          você sai.
        </P>
        <P>
          Os tempos abaixo são do Google Maps, saindo às 7h45 de uma segunda-feira. O número menor é o dia de trânsito
          leve; o maior, o dia ruim.
        </P>
      </LandingSection>

      <LandingSection heading="Do Leme e do começo de Copacabana">
        <Bullets
          items={[
            <>Da <strong>Rua Belfort Roxo</strong>: 5,8 km, de <strong>12 a 28 minutos</strong> de carro, chegando pela Rua das Laranjeiras.</>,
          ]}
        />
      </LandingSection>

      <LandingSection heading="Do Posto 2 ao Posto 6: pelo Rebouças">
        <P>
          Do meio e do fim do bairro, o caminho costuma ser o <strong>Túnel Rebouças</strong>, com saída no Cosme Velho,
          a poucos minutos da escola.
        </P>
        <Bullets
          items={[
            <>Da <strong>Rua Siqueira Campos</strong>: 7,1 km, de <strong>12 a 28 minutos</strong>.</>,
            <>Da <strong>Rua Francisco Sá (Posto 6)</strong>: 8,2 km, de <strong>14 a 35 minutos</strong>, pela Epitácio Pessoa e o Rebouças.</>,
          ]}
        />
      </LandingSection>

      <LandingSection heading="Sem carro: metrô e ônibus 422">
        <P>
          Da estação <strong>Siqueira Campos</strong>, pegue o metrô até o <strong>Largo do Machado</strong> e, de lá, a
          linha de ônibus <strong>422</strong>, que sobe a Rua das Laranjeiras. O trajeto completo leva cerca de{' '}
          <strong>23 minutos</strong> no horário de entrada, conforme a espera do ônibus.
        </P>
      </LandingSection>

      <LandingSection heading="Por que atravessar o túnel por uma escola Montessori">
        <P>
          Montessori não é um nome na fachada: é um <strong>ambiente preparado</strong>, com materiais concretos ao
          alcance da criança, <strong>turmas de idades misturadas</strong> e longos períodos de trabalho livre, em que
          cada criança escolhe o que fazer e repete até dominar. É isso que forma concentração, autonomia e gosto por
          aprender.
        </P>
        <LandingImage
          src="/images/montessori/sensorial-encaixes.jpg"
          alt="Criança concentrada trabalhando com os encaixes sólidos"
        />
        <P>
          Se você está comparando escolas, vale saber{' '}
          <Link to="/blog/escola-montessori-rio-de-janeiro-como-avaliar" className={linkCls}>
            como reconhecer uma escola Montessori de verdade
          </Link>{' '}
          e{' '}
          <Link to="/montessori-x-tradicional" className={linkCls}>
            o que muda em relação à escola tradicional
          </Link>
          .
        </P>
        <Highlight>
          Uma criança em período integral passa cerca de 1.800 horas por ano na escola. O trajeto é um custo pequeno e
          fixo; o que acontece nessas horas se acumula, na fase em que o cérebro mais se forma.
        </Highlight>
      </LandingSection>

      <LandingSection heading="Do berçário ao Ensino Fundamental, na mesma casa">
        <Bullets
          items={[
            <><strong>Agrupada 1:</strong> berçário e creche, de 9 meses a 3 anos, com 1 professora para cada 3 bebês até os 18 meses.</>,
            <><strong>Agrupada 2:</strong> pré-escola, de 2 anos e meio a 6 anos.</>,
            <><strong>Agrupada 3:</strong> Ensino Fundamental, de 7 a 12 anos.</>,
          ]}
        />
        <P>
          Imersão diária em inglês, alimentação preparada na escola, pátio arborizado com horta e zero telas. Horários
          das <strong>7h30 às 19h</strong>, com meio período, integral e estendido.{' '}
          <Link to="/turmas" className={linkCls}>
            Veja as turmas
          </Link>
          ,{' '}
          <Link to="/metodo-montessori" className={linkCls}>
            como o método funciona na sala
          </Link>{' '}
          e{' '}
          <Link to="/mensalidade" className={linkCls}>
            como funciona a mensalidade
          </Link>
          .
        </P>
      </LandingSection>

      <LandingSection heading="Perguntas de quem vem de Copacabana">
        <FAQ itens={faqEscolaMontessoriCopacabana} />
      </LandingSection>

      <LandingCTA
        heading="Venha cronometrar o caminho"
        text="Marque a visita no horário em que você faria o trajeto e veja a escola funcionando. Agende pelo WhatsApp ou pela página de agendamento."
      />
    </div>
  );
};
