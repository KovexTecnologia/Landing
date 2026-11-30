import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { CabecalhoSimples } from '@/components/CabecalhoSimples'
import { BreadcrumbJsonLd } from '@/components/JsonLd'
import { Rodape } from '@/components/Rodape'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, CONTACT_EMAIL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de Privacidade do Balanço · Kovex Tecnologia',
  description:
    'O que o app Balanço de controle financeiro guarda no seu celular, o que sai dele e para onde vai.',
  alternates: { canonical: '/balanco/privacidade' },
}

const ATUALIZADA_EM = '30 de novembro de 2026'

/**
 * Política do app Balanço (Android, br.com.kovex.financas), exigida pelo Google
 * Play e ligada de dentro do app. Mesma estrutura da /turntap/privacidade. Os
 * fatos vêm do código do app (repositório Finance): mudou o que ele lê, guarda
 * ou envia, muda esta página antes de publicar a versão.
 */
function Clausula({ numero, titulo, children }: { numero: string; titulo: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-fio pt-8 sm:grid-cols-[4rem_1fr]">
      <p className="rotulo pt-2 text-azul-claro">{numero}</p>
      <div>
        <h2 className="font-display text-subtitulo font-bold">{titulo}</h2>
        <div className="mt-4 grid gap-4 text-apoio">{children}</div>
      </div>
    </section>
  )
}

const Email = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className="link">
    {CONTACT_EMAIL}
  </a>
)

export default function PrivacidadeBalanco() {
  const a = COMPANY_ADDRESS

  return (
    <>
      <CabecalhoSimples />

      <main id="conteudo" className="py-secao">
        <article className="moldura">
          <h1 className="font-display text-titulo font-bold">Política de Privacidade do Balanço</h1>
          <p className="mt-8 max-w-texto text-abertura text-apoio">
            O Balanço é um app de controle financeiro pessoal para Android. Ele não tem cadastro, não tem anúncios e
            não envia seus lançamentos para servidores da Kovex. Abaixo, em detalhe, o que o app guarda, o que sai do
            seu celular e para onde vai. Atualizada em {ATUALIZADA_EM}.
          </p>

          <div className="mt-16 grid max-w-192 gap-12">
            <Clausula numero="01" titulo="Quem é responsável">
              <p>
                O Balanço, publicado como &quot;Balanço: Controle Financeiro&quot;, é desenvolvido pela {COMPANY_NAME},
                CNPJ {COMPANY_CNPJ}, com sede na {a.street}, {a.complement}, {a.district}, {a.city}/{a.state}, CEP{' '}
                {a.postalCode}.
              </p>
              <p>
                Para qualquer assunto de privacidade, escreva para <Email />.
              </p>
            </Clausula>

            <Clausula numero="02" titulo="O que fica no seu celular">
              <p>
                Tudo o que você registra no app: contas, cartões, lançamentos, categorias, orçamentos, objetivos,
                dívidas, filtros e observações. Esses dados ficam na área privada do app no seu aparelho. A Kovex não
                os recebe e não tem como vê-los.
              </p>
              <p>
                <strong>Comprovantes (fotos).</strong> Se você anexar a foto de um comprovante a um lançamento (pela
                câmera ou pela galeria), ou ler um comprovante por foto, a imagem é reduzida e guardada no banco de
                dados do app, junto do lançamento. Ela fica só no seu celular e entra nas suas cópias de segurança
                (item 04). A Kovex não a recebe.
              </p>
              <p>
                <strong>Sugestão de categoria.</strong> Para sugerir a categoria de um lançamento novo, o app compara o
                nome do lugar com as palavras dos seus próprios lançamentos e com uma lista de lojas e palavras comuns
                que já vem dentro do app. Isso é feito no seu celular, não envia nada para fora e não guarda nada além
                do que você já lançou.
              </p>
              <p>
                <strong>Cópia de segurança no próprio aparelho.</strong> Para o caso de o banco de dados do app ficar
                danificado, o app guarda, na área privada dele no seu celular, até 2 cópias recentes dos seus dados
                (cerca de uma por dia) e, se o banco chegar a se danificar, o arquivo danificado (só o mais recente).
                Essas cópias nunca saem do celular: não vão para o Google Drive nem para a Kovex. Elas são apagadas
                quando você restaura um backup, apaga os dados do app ou o desinstala.
              </p>
              <p>
                O backup automático do próprio Android é desligado para este app. As cópias dos seus dados são só as
                descritas neste item e no item 04.
              </p>
            </Clausula>

            <Clausula numero="03" titulo="Leitura de notificações (opcional, plano Premium)">
              <p>
                Se você ligar a opção <strong>Ler notificações dos bancos</strong>, aceitar o aviso que o app mostra e
                liberar o acesso a notificações nas configurações do Android, o app passa a examinar as notificações
                do celular, de <strong>qualquer app</strong> (as que estão na barra e as que chegarem), mesmo fechado,
                para encontrar movimentações financeiras.
              </p>
              <p>
                Só é guardada a notificação que traz um valor em reais e não é reconhecida como código, senha, oferta,
                promoção, fatura a vencer ou aviso de limite. Dela ficam o texto, o nome do app de origem, o valor, o
                estabelecimento (quando identificado) e a data. As demais notificações são ignoradas e não são
                guardadas, com uma exceção, descrita mais abaixo.
              </p>
              <p>
                <strong>
                  Isso pode incluir mensagens de conversa e SMS que citem um valor em reais
                </strong>
                , junto com o nome de quem enviou, se ele aparecer na notificação.
              </p>
              <p>
                <strong>A exceção, para você poder achar um gasto que o app deixou passar:</strong> o texto de uma
                notificação que tem valor em reais e parece uma movimentação (ou veio de um app de banco ou de SMS),
                mas que o app não transformou em entrada, fica numa lista <strong>só neste celular</strong>, junto do
                motivo, por até 14 dias e no máximo 30 avisos. Essa lista não vai para o backup, nem para o Google
                Drive, nem para a Kovex. Você a vê em <strong>Entradas dos bancos, Avisos que ficaram de fora</strong>,
                pode copiar o texto para mostrar a alguém e pode apagar tudo. Notificações que parecem trazer código de
                segurança, senha ou token <strong>nunca</strong> entram nessa lista.
              </p>
              <p>
                Nada vira lançamento sozinho: a entrada fica numa fila para você conferir. O texto fica no seu celular
                e entra nas suas cópias de segurança. Não é enviado à Kovex nem a terceiros. Descartar uma entrada a
                tira da fila, mas o registro continua no banco de dados do app até você apagar os dados do app ou
                desinstalá-lo.
              </p>
              <p>Você pode desligar a opção no app ou revogar o acesso nos ajustes do Android a qualquer momento.</p>
            </Clausula>

            <Clausula numero="04" titulo="Cópias de segurança">
              <p>
                <strong>No Google Drive (opcional).</strong> Se você conectar sua conta Google, o app envia uma cópia
                completa dos seus dados, incluindo os comprovantes anexados, para a pasta privada do app no <strong>seu</strong> Google Drive, por conexão
                criptografada (HTTPS). A cópia não tem senha própria do app: quem tiver acesso à sua conta Google e
                usar este app pode restaurá-la. O app pede somente a permissão para essa pasta própria e não vê os seus
                outros arquivos. A Kovex não recebe a cópia.
              </p>
              <p>
                O envio automático é do plano Premium; no plano Grátis a cópia é enviada quando você toca em{' '}
                <strong>Fazer backup agora</strong>. Restaurar é de todos os planos. São mantidas as 3 versões mais
                recentes, uma por dia dos últimos 7 dias e uma por semana das últimas 4 semanas.
              </p>
              <p>
                Desconectar a conta no app <strong>não apaga</strong> as cópias. Para apagá-las, abra o Google Drive no
                computador, vá em Configurações, Gerenciar apps, Balanço, e exclua os dados ocultos do app.
              </p>
              <p>
                <strong>Em arquivo (opcional).</strong> Você pode salvar uma cópia num arquivo, no local que escolher.
                Esse arquivo <strong>não tem senha</strong>: quem o tiver consegue ver os seus dados e os comprovantes anexados.
              </p>
              <p>
                <strong>Cópias de proteção.</strong> Antes de restaurar um backup, o app guarda no próprio aparelho uma
                cópia dos dados anteriores (até 3). Além dela, o app mantém no aparelho as cópias recentes descritas no item 02,
                para o caso de o banco de dados ficar danificado. Todas essas cópias ficam só no seu celular.
              </p>
              <p>
                O uso e a transferência, pelo Balanço, de informações recebidas das APIs do Google obedecem à{' '}
                <a href="https://developers.google.com/terms/api-services-user-data-policy" className="link">
                  Política de Dados do Usuário dos Serviços de API do Google
                </a>
                , incluindo os requisitos de Uso Limitado.
              </p>
            </Clausula>

            <Clausula numero="05" titulo="O que vai para prestadores de serviço">
              <p>
                <strong>Google (login).</strong> Ao conectar o Drive, você escolhe uma conta Google. O endereço de
                e-mail dela fica guardado no seu aparelho para o app mostrar qual conta está conectada.
              </p>
              <p>
                <strong>Google Play e RevenueCat (assinatura).</strong> A compra é processada pela Google Play; a Kovex
                não recebe dados do seu cartão. Para saber se a assinatura está ativa, o app usa o serviço RevenueCat,
                que recebe um identificador anônimo gerado para a instalação, o histórico de compras do app e dados
                técnicos como idioma e moeda.
              </p>
              <p>
                <strong>Google ML Kit e leitor de códigos (leitura de comprovantes, QR e boleto).</strong> A leitura de uma foto ou print é feita no
                próprio aparelho, e a imagem não é enviada à Kovex nem a terceiros. Se você usar{' '}
                <strong>Ler comprovante</strong>, a foto (reduzida) fica guardada no app junto do lançamento que você
                criar, como descrito no item 02, e o texto reconhecido é guardado para você conferir. Ao usar{' '}
                <strong>Ler QR ou boleto</strong>, quem usa a câmera é a tela de leitura de códigos da Google, que faz
                parte do Google Play Services: o app não recebe a imagem, só o texto do código. As bibliotecas do Google
                enviam ao Google dados de diagnóstico e uso, como modelo e sistema do aparelho, versão do app,
                identificador da instalação, desempenho e códigos de erro.
              </p>
              <p>O Balanço não vende dados, não faz publicidade e não usa ferramentas de análise próprias.</p>
            </Clausula>

            <Clausula numero="06" titulo="Arquivos e códigos que você escolhe">
              <p>
                A leitura de extratos (OFX), de arquivos CSV e de comprovantes, e as fotos que você anexar, só
                acontecem com os arquivos que você selecionar ou com a foto que você tirar. A exportação de relatórios grava no local que você escolher.
              </p>
              <p>
                <strong>Códigos de Pix e boleto.</strong> Ao ler um QR do Pix, um Pix copia e cola ou um boleto (pela
                câmera, ou colando o código, caso em que o app lê a área de transferência somente quando você toca em{' '}
                <strong>Colar código</strong>), o app extrai o valor, o nome do recebedor e a cidade e cria uma entrada
                para você conferir, sem usar a internet. A <strong>chave Pix</strong> que vem no código (que pode ser
                CPF, telefone ou e-mail) não é guardada.
              </p>
              <p>
                <strong>Extratos.</strong> Ao ler um extrato, o app compara as transações com os seus lançamentos, no
                próprio celular, para não duplicar o que já está lançado e para mostrar o que está lançado e não
                aparece no extrato. A conta que você escolher para o extrato é usada só nessa comparação.
              </p>
            </Clausula>

            <Clausula numero="07" titulo="Permissões que o app pede">
              <p>
                <strong>Internet</strong>, para o backup no Drive e a assinatura. <strong>Biometria ou senha do
                celular</strong>, para o bloqueio do app: quem confere a sua digital é o Android, e o app não a recebe.{' '}
                <strong>Notificações</strong>, para os avisos de contas a vencer e de entradas para conferir.{' '}
                <strong>Acesso a notificações</strong>, para a leitura descrita no item 03.{' '}
                <strong>Serviço em segundo plano</strong>, para manter essa leitura funcionando. O Balanço{' '}
                <strong>não pede permissão de câmera</strong>: para fotografar um comprovante ele abre o app de câmera
                do seu celular e recebe só a foto que você confirmar; para ler um QR ou código de barras, quem usa a
                câmera é a tela de leitura da Google (Google Play Services), e o app recebe só o texto do código.
              </p>
            </Clausula>

            <Clausula numero="08" titulo="Por quanto tempo os dados ficam">
              <p>
                No aparelho, até você apagar os dados do app ou desinstalá-lo. Itens apagados dentro do app são
                marcados como apagados e podem permanecer no banco de dados até lá; já os comprovantes são apagados de
                verdade quando você remove o comprovante ou o lançamento. As cópias de segurança do próprio aparelho (item 02)
                são trocadas por outras mais novas (ficam só as 2 mais recentes) e apagadas quando você restaura um
                backup. A lista de avisos que ficaram de fora (item 03) apaga sozinha o que tem mais de 14 dias. No Google Drive, pelo prazo do item
                04 ou até você excluí-los. Os dados de assinatura são mantidos pelo RevenueCat e pela Google Play
                enquanto necessários para a compra e para as obrigações legais.
              </p>
            </Clausula>

            <Clausula numero="09" titulo="Crianças">
              <p>O Balanço é destinado a adultos e não é direcionado a crianças.</p>
            </Clausula>

            <Clausula numero="10" titulo="Seus direitos">
              <p>
                Você pode pedir confirmação, acesso, correção ou exclusão de dados pessoais, inclusive dos dados de
                assinatura guardados pelo RevenueCat, e exercer os demais direitos do art. 18 da Lei nº 13.709/2018
                (LGPD), escrevendo para <Email />. Você também pode recorrer à Autoridade Nacional de Proteção de
                Dados (ANPD).
              </p>
            </Clausula>

            <Clausula numero="11" titulo="Mudanças nesta política">
              <p>
                Se uma versão futura do Balanço passar a tratar outros dados ou a enviá-los para outro destino, esta
                política será atualizada antes da publicação dessa versão. A data no topo da página indica a versão em
                vigor.
              </p>
            </Clausula>
          </div>
        </article>
      </main>

      <Rodape base="/" />
      <BreadcrumbJsonLd
        trilha={[
          { nome: 'Início', caminho: '/' },
          { nome: 'Política de Privacidade do Balanço', caminho: '/balanco/privacidade' },
        ]}
      />
    </>
  )
}
