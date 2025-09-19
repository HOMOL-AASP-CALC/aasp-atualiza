<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Juros {{ jurosForm  }} </template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
            <input type="radio"  value="1" v-model="info.modo" :checked="info.modo=='1'"> Não desejo calcular juros sobre esse valor<br />
            <input type="radio"  value="3" v-model="info.modo" :checked="info.modo=='3'"> Usar o juros padrão <br />
            <input type="radio"  value="2" v-model="info.modo" :checked="info.modo=='2'"> Desejo calcular o juros utilizando a tabela abaixo<br />
          <br />
           <div v-if="info.modo=='2'">
            <table class="tabela1">
              <tr>
                <td>
                  Data Inicial:
                </td>
                <td>
                  Data Final:
                </td>
                <td>
                  Percentual:
                </td>
                <td>
                  Tipo de cálculo:
                </td>
              </tr>
              <tbody v-for="(item, index) in info.juros_detalhado ">

                <tr>
                  <td>
                    <inputData  v-model='item.inicio' @change="item.inicio = $event.target.value" :errado="erro_tabela[index].i"/>
                  </td>
                  <td>
                    <inputData  v-model='item.fim' @change="item.fim = $event.target.value" :errado="erro_tabela[index].f"  />
                  </td>
                  <td>
                    <inputNum  :valor='item.percentual' @change="item.percentual = limpaNum( $event.target.value )"  :errado="erro_tabela[index].p"/>
                  </td>
                  <td>
                    <select class="select2" v-model="item.tipo">
                      <option  v-for="item in tipos_calc" :value="item.value" >{{ item.descricao }}</option>
                    </select>
                  </td>
                </tr> 
              </tbody>

            </table>
<!-- {{ erro_tabela }} -->
            <br />
            <table class="tabela1">
              <tr>
                <td>
                  Juros proporcional (pró-rata)?
                </td>
              </tr>
              <tr>
                <td>
                  <input type="radio"  value="1" v-model="info.pro_rata"> Sim <br />
                  <input type="radio"  value="0" v-model="info.pro_rata"> Não
                </td>

              </tr>
            </table>
           </div>

           <button  type="button"   class="btn-open-modal"  @click="enviaForm"   aria-label="Close Modal"> OK </button>
           <button  type="button"   class="btn-open-modal"  @click="close"   aria-label="Close Modal"> Cancelar </button>
        </div>
      </template>
    </Modal>

</template>

<script>
import { useEventStore } from '../store/EventStore'
import Modal from "./modal.vue";
import inputData from './inputData.vue'
import inputNum from './inputNum.vue'
import calcUtil from '../plugins/calcUtil' 
import func from '../plugins/func'

export default {
  props: {
      jurosForm: {
        type: String
      }
    },
  setup() {
      const eventStore = useEventStore() 
      return {
        eventStore
      }
  },
  components: {
    Modal, inputData, inputNum , 
  },
  mixins: [ calcUtil, func ],
  data() {
    return {
      visible: false,
      tipos_calc: [
        { value: 's', descricao: 'simples (mensal)' },
        { value: 'sa', descricao: 'simples (anual)', mostrarPerc: true },
        { value: 'c', descricao: 'capitalizados mensalmente' },
        { value: 'taxalegal', descricao: 'Taxa Legal (Lei 14.905/2024)' },
        { value: 'cs', descricao: 'capitalizados semestralmente' },
        { value: 'ca', descricao: 'capitalizados anualmente' },
        { value: 'selics', descricao: 'Selic não capitalizada' },
        { value: 'selics_mais1', descricao: 'Selic não capitalizada + 1% no final' },
        { value: 'selica', descricao: 'Selic capitalizada mensalmente' },
        { value: 'poupanca_nova_simples', descricao: 'Poupança (Bacen tabela 196, a partir de 04/05/2012) não capitalizada mensalmente' },
        { value: 'poupanca_nova', descricao: 'Poupança (Bacen tabela 196, a partir de 04/05/2012) capitalizada mensalmente' },
        { value: 'poupanca_204_simples', descricao: 'Poupança - Rentabilidade adicional no período (Bacen tabela 204, a partir de 01/02/1991) não capitalizada mensalmente' },
        { value: 'poupanca_204', descricao: 'Poupança - Rentabilidade adicional no período (Bacen tabela 204, a partir de 01/02/1991) capitalizada mensalmente' },
        { value: 'poupanca_simples', descricao: 'Poupança não capitalizada mensalmente' },
        { value: 'poupanca', descricao: 'Poupança capitalizada mensalmente' },
      ],
      info: {
        modo: '3', 
        pro_rata: '0',
        juros_detalhado: [{ inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'}],
      },
      erro_tabela: [ {i:0,f:0,p:0}, {i:0,f:0,p:0}, {i:0,f:0,p:0} ]
    };
  },
  methods: {
    resetErros () {
      this.erro_tabela = [] 
      for (var i=0; i<=3; i++) {
        this.erro_tabela[i] = { i: 0, f: 0, p: 0}
      }
    },
    openModal(id) {
      var n = this.eventStore.listaCalc.findIndex( x => x.id == id )
      this.idItem = n  
      this.resetErros() 

      // console.log('idItem', n)
      // console.log('this.eventStore.listaCalc[id]', this.eventStore.listaCalc[id])

      // this.info.modo = '3'
      // this.info.pro_rata = '0'
      // this.info.juros_detalhado = [{ inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'}];

      if (this.jurosForm == 'Moratórios')  {
        if (typeof this.eventStore.listaCalc[ this.idItem ].juros_moratorios !== 'undefined') {
            // console.log('passei mora ',this.eventStore.listaCalc[ this.idItem  ].juros_moratorios)
          this.info = this.eventStore.listaCalc[ this.idItem  ].juros_moratorios
        }
      }  else {
        if (typeof this.eventStore.listaCalc[ this.idItem  ].juros_compensatorios !== 'undefined') {
            // console.log('passei comp ',this.eventStore.listaCalc[ this.idItem  ].juros_compensatorios)
            this.info = this.eventStore.listaCalc[ this.idItem ].juros_compensatorios
        }
      }
      this.visible = true;
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
      this.resetErros() 

      var formOk = true

      if (this.info.modo == '2') {
        for (var i in this.info.juros_detalhado) {
          if ( this.info.juros_detalhado[i].inicio != '' && !this.dataOk(this.info.juros_detalhado[i].inicio) ) { formOk = false; this.erro_tabela[i].i = 1; }
          if ( this.info.juros_detalhado[i].fim != '' && !this.dataOk(this.info.juros_detalhado[i].fim) ) { formOk = false; this.erro_tabela[i].f = 1; }
        }

        if (formOk) {
          for (var i in this.info.juros_detalhado) {
            if ( this.dia2yyyymmddInt(this.info.juros_detalhado[i].inicio) > this.dia2yyyymmddInt(this.info.juros_detalhado[i].fim) ) { 
              formOk = false; 
              this.erro_tabela[i].i = 1; 
              this.erro_tabela[i].f = 1;
            }
          }
        }
      }
      

      if (formOk) {
        if (this.jurosForm == 'Moratórios') {
          this.eventStore.enviaDados("multi", { "idItem": this.idItem, "juros_moratorios": this.info } )
        } else {
          this.eventStore.enviaDados("multi", { "idItem": this.idItem, "juros_compensatorios": this.info } )
        }
        this.close () 
      }
    }
  }
};
</script>

<style scoped>

.select1 {
  border: 1px #ddd solid;
  max-width: 400px;
  padding: 3px;
  border-radius: 5px;
}

.select2 {
  border: 1px #ddd solid;
  max-width: 180px;
  padding: 3px;
  border-radius: 5px;
}

.div_master {
  width: 600px;
  min-height: 496px;
}

.tabela1 {
  border: 1px #ddd solid;
  width: 100%;
  border-spacing: 0px;
  border-collapse: collapse;
}

.tabela1  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: left;
  vertical-align: top;
}


</style> 