<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Juros {{ jurosForm  }}</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
            <input type="radio"  value="s" v-model="modo" :checked="modo=='s'"> Formulário simplificado 
            <input type="radio"  value="a" v-model="modo" :checked="modo=='a'"> Formulário avançado <br />
          <br />
           <div v-if="modo=='s'">
            <table class="tabela1">
              <tr>
                <td>Tipo de cálculo:  </td>
                <td v-show="showPerc()">Percentual: </td>
              </tr>
              <tr>
                <td>
                  <select class="select1" v-model="tipo_calculo">
                    <option  v-for="item in tipos_calc" :value="item.value" >{{ item.descricao }}</option>
                  </select>
                </td>
                <td v-show="showPerc()">
                  <inputNum  :valor='percentual' name="percentual" @change="percentual = limpaNum( $event.target.value )"  />
                </td>
              </tr>
              <tr v-if="jurosForm != 'Moratórios'">
                <td colspan="2">
                  <input type="checkbox"  v-model="MsobreC"> Calcular juros moratórios sobre os juros compensatórios
                </td>
              </tr>
            </table>
           </div>

           <div v-if="modo=='a'">
            <table class="tabela1">
              <tr>
                <td>
                  Data Inicial:
                </td>
                <td>
                  Data Final:
                </td>
                <td>
                  Tipo de cálculo:
                </td>
                <td>
                  Percentual:
                </td>
              </tr>
              <tbody v-for="(item, index) in juros_detalhado">
                <tr>
                  <td>
                    <inputData  v-model='item.inicio' @change="item.inicio = $event.target.value" :errado="erro_tabela[index].i"/>
                  </td>
                  <td>
                    <inputData  v-model='item.fim' @change="item.fim = $event.target.value" :errado="erro_tabela[index].f"  />
                  </td>

                  <td >
                    <select class="select2" v-model="item.tipo">
                      <option  v-for="item in tipos_calc" :value="item.value" >{{ item.descricao }}</option>
                    </select>
                  </td>
                  <td>
                    <div  v-show="showPercItem(item)"> 
                    <inputNum  :valor='item.percentual' @change="item.percentual =limpaNum( $event.target.value)"  :errado="erro_tabela[index].p"/>
                  </div>
                  </td>
                </tr>
              </tbody>

            </table>
           </div>

           <div >
            <br />
            <table class="tabela1">
              <tr>
                <td>
                  Juros proporcional (pró-rata)?
                </td>
                <td>
                  Juros a partir de:
                </td>
              </tr>
              <tr>
                <td>
                  <input type="radio"  value="1" v-model="pro_rata"> Sim <br />
                  <input type="radio"  value="0" v-model="pro_rata"> Não
                </td>
                <td>
                  <input type="radio"  value="vencimento" v-model="a_partir"> Data do vencimento <br />
                  <input type="radio"  value="citacao" v-model="a_partir"> A partir da citação: 
                  <inputData v-model="data_citacao" v-if="a_partir=='citacao'"  @change="data_citacao = $event.target.value" :errado="erro_data_citacao" /><br  v-if="a_partir!='citacao'"  />
                  <input type="radio"  value="data-fixa" v-model="a_partir"> Sempre em uma data fixa: 
                  <inputData v-model="data_citacao" v-if="a_partir=='data-fixa'"  @change="data_citacao = $event.target.value" :errado="erro_data_citacao" /><br />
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
        { value: 's', descricao: 'simples (mensal)', mostrarPerc: true },
        { value: 'sa', descricao: 'simples (anual)', mostrarPerc: true },
        { value: 'c', descricao: 'capitalizados mensalmente', mostrarPerc: true  },
        { value: 'taxalegal', descricao: 'Taxa Legal (Lei 14.905/2024)', mostrarPerc: false  },
        { value: 'cs', descricao: 'capitalizados semestralmente' , mostrarPerc: true },
        { value: 'ca', descricao: 'capitalizados anualmente', mostrarPerc: true },
        { value: 'selics', descricao: 'Selic não capitalizada' , mostrarPerc: false },
        { value: 'selics_mais1', descricao: 'Selic não capitalizada + 1% no final', mostrarPerc: false  },
        { value: 'selica', descricao: 'Selic capitalizada mensalmente', mostrarPerc: false },
        { value: 'poupanca_nova_simples', descricao: 'Poupança (Bacen tabela 196, a partir de 04/05/2012) não capitalizada mensalmente', mostrarPerc: false },
        { value: 'poupanca_nova', descricao: 'Poupança (Bacen tabela 196, a partir de 04/05/2012) capitalizada mensalmente', mostrarPerc: false },
        { value: 'poupanca_204_simples', descricao: 'Poupança - Rentabilidade adicional no período (Bacen tabela 204, a partir de 01/02/1991) não capitalizada mensalmente', mostrarPerc: false },
        { value: 'poupanca_204', descricao: 'Poupança - Rentabilidade adicional no período (Bacen tabela 204, a partir de 01/02/1991) capitalizada mensalmente', mostrarPerc: false },
        { value: 'poupanca_simples', descricao: 'Poupança não capitalizada mensalmente' , mostrarPerc: false},
        { value: 'poupanca', descricao: 'Poupança capitalizada mensalmente', mostrarPerc: false},
      ],
        MsobreC: false, 
        modo: "s",
        percentual: '1',
        tipo_calculo: 's',
        pro_rata: 0,
        a_partir: 'vencimento',
        data_citacao: '', 
        juros_detalhado: [
          { inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'},
          { inicio: '', fim: '', percentual: 0, tipo: 's'},{ inicio: '', fim: '', percentual: 0, tipo: 's'} 
        ],
        erro_tabela: [ {i:0,f:0,p:0}, {i:0,f:0,p:0}, {i:0,f:0,p:0}, {i:0,f:0,p:0} ],
        erro_data_citacao: 0
    };
  },
  methods: {
    showPerc () {
      return this.tipos_calc.find( (x)=>x.value==this.tipo_calculo).mostrarPerc
    },
    showPercItem (item) {
      console.log(item)
      return this.tipos_calc.find( (x)=>x.value==item.tipo).mostrarPerc
    },
    resetErros () {
      this.erro_data_citacao = 0
      for (var i in this.erro_tabela) {
        this.erro_tabela[i] = { i: 0, f: 0, p: 0}
      }
    },
    openModal() {
      this.visible = true;
      this.resetErros() 

      console.log('this.jurosForm ', this.jurosForm )

      if (this.jurosForm == 'Moratórios')  {
        if (typeof this.eventStore.infoCalc.juros_moratorios !== 'undefined') {
          this.modo = this.eventStore.infoCalc.juros_moratorios.modo
          this.pro_rata = this.eventStore.infoCalc.juros_moratorios.pro_rata
          this.percentual = this.eventStore.infoCalc.juros_moratorios.percentual
          this.tipo_calculo = this.eventStore.infoCalc.juros_moratorios.tipo_calculo
          this.a_partir = this.eventStore.infoCalc.juros_moratorios.a_partir
          this.data_citacao = this.eventStore.infoCalc.juros_moratorios.data_citacao
          this.juros_detalhado = this.eventStore.infoCalc.juros_moratorios.juros_detalhado
        }
      }  else {
        if (typeof this.eventStore.infoCalc.juros_compensatorios !== 'undefined') {
          this.modo = this.eventStore.infoCalc.juros_compensatorios.modo
          this.pro_rata = this.eventStore.infoCalc.juros_compensatorios.pro_rata
          this.percentual = this.eventStore.infoCalc.juros_compensatorios.percentual
          this.tipo_calculo = this.eventStore.infoCalc.juros_compensatorios.tipo_calculo
          this.a_partir = this.eventStore.infoCalc.juros_compensatorios.a_partir
          this.data_citacao = this.eventStore.infoCalc.juros_compensatorios.data_citacao
          this.juros_detalhado = this.eventStore.infoCalc.juros_compensatorios.juros_detalhado
          if (typeof this.eventStore.infoCalc.juros_compensatorios === 'undefined') {
            this.MsobreC = false
          } else {
            this.MsobreC = this.eventStore.infoCalc.juros_compensatorios.MsobreC
          }
        }
      }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
      this.resetErros() 

      var info = {
        modo: this.modo,
        percentual: this.percentual,
        tipo_calculo: this.tipo_calculo,
        pro_rata: this.pro_rata,
        a_partir: this.a_partir,
        data_citacao: this.data_citacao, 
        juros_detalhado: this.juros_detalhado,
      }

      if (this.jurosForm != 'Moratórios') {
        info.MsobreC = this.MsobreC
      }

      var formOk = true

      if (info.a_partir == 'citacao') {
        if ( !this.dataOk(info.data_citacao) ) {
          this.erro_data_citacao = 1 
          formOk = false;
        }
      }

      if (info.modo == 'a') {
        for (var i in info.juros_detalhado) {
          if ( info.juros_detalhado[i].inicio != '' && !this.dataOk(info.juros_detalhado[i].inicio) ) { formOk = false; this.erro_tabela[i].i = 1; }
          if ( info.juros_detalhado[i].fim != '' && !this.dataOk(info.juros_detalhado[i].fim) ) { formOk = false; this.erro_tabela[i].f = 1; }
        }

        if (formOk) {
          for (var i in info.juros_detalhado) {
            if ( this.dia2yyyymmddInt(info.juros_detalhado[i].inicio) > this.dia2yyyymmddInt(info.juros_detalhado[i].fim) ) { 
              formOk = false; 
              this.erro_tabela[i].i = 1; 
              this.erro_tabela[i].f = 1;
            }
          }
        }
      }
      

      if (formOk) {
        if (this.jurosForm == 'Moratórios') {
          this.eventStore.enviaDados("multi", { "juros_moratorios": info } )
        } else {
          this.eventStore.enviaDados("multi", { "juros_compensatorios": info } )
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