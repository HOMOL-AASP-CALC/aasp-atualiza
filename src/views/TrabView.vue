<template>
  <div>
    <topoAASP />
    <!-- <topo /> -->

    <div class="container" style="padding: 20px;">
      <div class="alert alert-warning" style="margin-bottom: 20px; padding: 20px; background:  #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px;">
        <div style="display: flex; align-items: flex-start; gap: 12px;">
      
          <div>
            <h3 style="color: #333; margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">
              Versão Descontinuada
            </h3>
            <p style="color: #333; margin: 0; line-height: 1.5; font-size: 14px;">
              Este cálculo foi feito com a versão anterior do sistema. Desde então tivemos alterações significativas, 
              como as da <strong>Lei 14.905/2024</strong>, o que impede que este cálculo seja editável. <br />
              Mantivemos a última versão disponível para sua consulta.
            </p>
            <p @click="openPDF" style="text-decoration: none; color: #9C230C; cursor: pointer;">

                <span style="display: flex; align-items: center; gap: 6px;">
                 <font-awesome-icon icon="file-pdf"  title="Ver PDF do cálculo" style="color: #9C230C; font-size: 20px;"/> Baixe o PDF deste cálculo
                </span>
         
            </p>
          </div>
        </div>
      </div>
      
      <!-- Área para exibir o conteúdo HTML -->
      <div v-if="htmlContent" style="margin-top: 20px; width:100%;">
        <div 
          v-html="htmlContent" 
          style="border: 1px solid #ddd; padding: 15px; background: #f9f9f9; border-radius: 4px;  overflow-y: auto;"
        ></div>
      </div>
    </div>

    <!-- <botoesNavegacao /> -->
    <br /><br /><br />
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// import topo from '../components/topo.vue'
import topoAASP from '../components/topo_aasp.vue'
import { useEventStore } from '../store/EventStore'

 let idCalc = ref(0)

export default {
    setup() {
      const eventStore = useEventStore() 
      eventStore.startStore()

      const route = useRoute()

      // Pegar o ID da URL (?id=xxx) ou usar valor padrão
      const calculoId = route.query.id 
      const calculoTipo = route.query.tipo 
      console.log('calculoId:', calculoId, 'calculoTipo:', calculoTipo)
     
      
      // Variáveis reativas
      let url1 = `${eventStore.hostSOCKET}/calculosDiversos/pdfT4/html/${calculoId}`
      if (calculoTipo == 'A2') {
        url1 = `${eventStore.hostSOCKET}/calculosDiversos/pdfA/pdf/a2/${calculoId}`
      }
      if (calculoTipo == 'ATUA') {
        url1 = `${eventStore.hostSOCKET}/calculosDiversos/pdfA/pdf/a1/${calculoId}`
      }
      if (calculoTipo == 'TRAB') {
        url1 = `${eventStore.hostSOCKET}/calculosDiversos/pdfA/pdf/trab/${calculoId}`
      }
      const url = ref(url1)
      console.log(url1)
      const htmlContent = ref('')
      const carregando = ref(false)
      const erro = ref('')

      idCalc.value = calculoId

      // Função para carregar HTML da URL
      const carregarHTML = async () => {
        if (!url.value) {
          erro.value = 'Por favor, insira uma URL válida'
          return
        }

        carregando.value = true
        erro.value = ''
        htmlContent.value = ''

        try {
          // Usando fetch para buscar o conteúdo
          const response = await fetch(url.value, {
            method: 'GET',
            mode: 'cors', // Pode precisar ajustar dependendo da URL
          })

          if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`)
          }

          const html = await response.text()
          if (html != '{"sucesso":0,"msg":"sem_permissao"}') {
            htmlContent.value = html
          }
          

        } catch (error) {
          console.error('Erro ao carregar HTML:', error)
          
          // Tratamento de diferentes tipos de erro
          if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
            erro.value = 'Erro de CORS ou URL inacessível. Tente uma URL que permita requisições cross-origin.'
          } else {
            erro.value = `Erro ao carregar: ${error.message}`
          }
        } finally {
          carregando.value = false
        }
      }

      // Função para abrir PDF
      const openPDF = () => {
        console.log('Abrindo PDF para cálculoId:', calculoId, 'calculoTipo:', calculoTipo)
        let tipo = ''
        if (calculoTipo == 'ATUA') { 
          tipo = 'a1'
         }
         if (calculoTipo == 'A2') { 
          tipo = 'a2'
         }
         if (calculoTipo == 'TRAB') { 
          tipo = 'trab'
        }
        if (calculoTipo != 'T4') {
          window.open(`${eventStore.hostSOCKET}/calculosDiversos/pdfA/${tipo}/pdf/${calculoId}`, '_blank');
          return;
        }
        window.open(`${eventStore.hostSOCKET}/calculosDiversos/pdfT4/pdf/${calculoId}`, '_blank')
      }

      // Carregar HTML automaticamente quando o componente for montado
      onMounted(() => {
        carregarHTML()
      })

      return {
        eventStore,
        url,
        htmlContent,
        carregando,
        erro,
        carregarHTML,
        openPDF
      }
    },
    components: {
        topoAASP
    }
}
</script>
