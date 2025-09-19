<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Índice de correção monetária</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
            <div v-if="minhasTabelasMescladas.length>0 || minhasTabelasPersonalizadas.length>0">
            <input type="radio" v-model="modo_indexador" value="um"> Um indexador 
            <input type="radio" v-model="modo_indexador" value="multi"> Multiplos indexadores
            <input type="radio" v-model="modo_indexador" value="personal"> Tabelas personalizadas 
            <br /><br />
            </div>

            <div v-if="modo_indexador=='um'">
              <b>Selecione o indexador:
                  <!-- {{  selecionado }} -->
              </b><br />
              <input v-model="busca" class="input_busca" placeholder="Buscar indexador"/>
              <br />
<!-- {{ indices_filtrados }} -->
              <table class="tabela1">
                <tr>
                  <td>
                      <div class="div_lista">
                          <table style="width: 100%">
                              <tbody v-for="i in indices_filtrados">
                                  <tr class="item_menu">
                                      <td :class="classItemMenu(i.id)" @click="setIndexador(i.id)">{{ i.str }}</td>
                                  </tr>
                              </tbody>
                          </table>
                      </div>
                  </td>
                </tr>
              
              </table>
            </div>

            <div v-if="modo_indexador=='personal'">
              <b>Selecione o indexador:</b><br />

              <table class="tabela1">
                <tr>
                  <td>
                      <div class="div_lista">
                          <table style="width: 100%">
                              <tbody v-for="i in minhasTabelasPersonalizadas">
                                  <tr class="item_menu">
                                      <td :class="classItemMenu(i.id)" @click="setIndexador(i.id)">{{ i.nome }}</td>
                                  </tr>
                              </tbody>
                          </table>
                      </div>
                  </td>
                </tr>
              </table>
            </div>

            <div v-if="modo_indexador=='multi'">
              <p v-if="!verIndicesMescladosGravados">
                <table class="tabelinha_alinha_link">
                  <tr>
                    <td><b>Digite um nome para sua tabela com vários indicadores:</b></td>
                    <td> <a @click="inverteVerMesclado()">Ver salvos</a></td>
                  </tr>
                </table>
    
                <input v-model="multiIndexadorInfo.nome" class="input_busca" placeholder="Nome da tabela"/><br />
              </p>
              <p v-if="verIndicesMescladosGravados">
                <!-- {{ minhasTabelasMescladas }} -->
                <!-- <hr /> -->
                <!-- {{  tabelaMescladaSel }} -->
                
                <table class="tabelinha_alinha_link">
                  <tr>
                    <td><b>Selecione um índice mesclado criado por você:</b></td>
                    <td><a @click="inverteVerMesclado()">Criar novo</a></td>
                  </tr>
                </table>
                 
             
               
                <select class="input_select" v-model="tabelaMescladaSel" @change="selecionaTabelaMesclada()">
                  <option value="0" disabled selected>Selecione...</option>
                  <option v-for="i in minhasTabelasMescladas" :value="i.id">{{i.id}} {{ i.nome }}</option>
                </select>
              </p>
              <!-- {{  multiIndexador  }} -->
              <table class="tabela1" v-if="tabelaMescladaSel>0 || !verIndicesMescladosGravados">
                <tr>
                  <td>Indexador</td>
                  <td style="min-width: 100px;">Início</td>
                  <td style="min-width: 100px;">Fim</td>
                </tr>
                <tbody v-for="(i, index) in multiIndexador">
                  <tr v-if="(index<1) || (index>=1 && multiIndexador[ index-1 ].id>0 )"> 
                    <td>
                      <select v-model="multiIndexador[ index ].id" @change="mudaMultiIndexador(index)" class="input_select">
                        <option v-for="i in indices_mesclavel" :value="i.id">{{ i.str }}</option>
                      </select>
                    </td>
                    <td v-if="index>0">
                      <select class="input_select" v-model="multiIndexador[ index ].inicio" v-if="sel_periodo(i.id).length>0" @change="mudaInicioIndexador(index)">
                        <option v-for="d in sel_periodo(i.id)" :value="d">{{ d.substring(3) }}</option>
                      </select>
                      <div v-else>-</div>
                      <!-- {{ i.inicio }} -->
                    </td>
                    <td v-if="index<=0">{{ i.inicio.substring(3) }}</td>
                    <td><div  v-if="i.id>0">{{ i.fim.substring(3) }}</div><div v-else>-</div></td>

                  </tr>
                </tbody>
              </table>
              <!-- {{  multiIndexador }} -->
            </div>

            <button type="button"   class="btn-open-modal"  @click="modalRediredirect"   aria-label="Close Modal" style="width: 110px;">Criar tabela</button> 
           <button v-if="modo_indexador=='multi'"  type="button"   class="btn-open-modal"  @click="enviaForm"   aria-label="Close Modal"> OK </button> 
           <button  type="button"   class="btn-open-modal"  @click="close"   aria-label="Close Modal"> Cancelar </button>
        </div>
      </template>
    </Modal>

    <modalRedirecionarTabelas ref="mRedirect"></modalRedirecionarTabelas>

</template>

<script>
import { useEventStore } from '../store/EventStore'
import Modal from "./modal.vue";
import axios from 'axios' 
import calcUtil from '../plugins/calcUtil'
import modalRedirecionarTabelas from './modalRedirecionarTabelas.vue';  


export default {

  setup() {
      const eventStore = useEventStore() 
      return {
        eventStore
      }
  },
  components: { Modal, modalRedirecionarTabelas},
  data() {
    return {
      visible: false,
      indices: [], 
      selecionado: this.eventStore.infoCalc.indexador,
      busca: '',
      modo_indexador: 'um',
      multiIndexador: [
        {inicio: '', fim:'', id: 0},
        {inicio: '', fim:'', id: 0},
        {inicio: '', fim:'', id: 0},
        {inicio: '', fim:'', id: 0},
        {inicio: '', fim:'', id: 0}
      ],
      minhasTabelasMescladas: [],
      minhasTabelasPersonalizadas: [],
      tabelaMescladaSel: 0,
      // multiIndexador_id: 0,
      multiIndexadorInfo: {
        nome: '',
        id: 0,
        indices: []
      },
      verIndicesMescladosGravados: false   
    };
  },
  mounted () {
    let that = this 
      axios.get(`${this.hostAJS}/listaTabelasAtualiza`, { withCredentials: true ,headers: { 'whitelabeltoken': this.whiteLabelToken } }).then(function(res) {
        that.indices = [] 
        let r = res.data

        for (let i in r) {
          if (r[i].ativo_novo_atualiza > 0) {
            that.indices.push({ id: r[i].indice, str: r[i].nome, calculo: r[i].calculo, inicio: r[i].inicio, maximo: r[i].maximo, mesclavel: r[i].mesclavel })
        
          }
        }
        that.indices.sort(function(a, b) {
          let textA = a.str.toUpperCase();
          let textB = b.str.toUpperCase();
          return (textA < textB) ? -1 : (textA > textB) ? 1 : 0;
        }) 
      })
      this.leTabelasPersonalizadas() 
    },
    mixins: [calcUtil], 
  methods: {
    openModal() {
        this.visible = true;
        this.selecionado = this.eventStore.infoCalc.indexador
        this.modo_indexador = this.eventStore.infoCalc.modo_indexador

        // console.log('this.eventStore.infoCalc.multiIndexador', this.eventStore.infoCalc.multiIndexador)
        if (this.modo_indexador == "multi") {
          this.tabelaMescladaSel =  this.eventStore.infoCalc.multiIndexador.id
        } else {
          this.eventStore.infoCalc.multiIndexador = {id: 0, nome: '', indices: []}
        }

        if (this.tabelaMescladaSel > 0)  {
          this.verIndicesMescladosGravados = true
          console.log('this.eventStore.infoCalc.multiIndexador', this.eventStore.infoCalc.multiIndexador)
          this.multiIndexador = this.eventStore.infoCalc.multiIndexador.indices
        }
        
        this.busca = '' 
        this.leTabelasMescladas()
    },
    close() {
      this.visible = false;
    },
    modalRediredirect () {
      console.log('passando no modalTabelinha')
      this.$refs['mRedirect'].openModal(  )
    },
    leTabelasMescladas () {
      // return;
      var that = this
      axios.get(`${this.hostAJS}/listaTabelasMescladas`, { withCredentials: true ,headers: { 'whitelabeltoken': this.whiteLabelToken } }).then(function(res) {
        that.minhasTabelasMescladas = [] 
        var r = res.data
        // console.log('r', r)
        if (r.length>0) {
          that.verIndicesMescladosGravados = true 
        }
      
        for (var i in r) {
          that.minhasTabelasMescladas.push({ id: r[i].id, nome: r[i].nome,  dados: r[i].dados })
        }
      })
    },
    leTabelasPersonalizadas () {
      // return;
      var that = this
      axios.get(`${this.hostAJS}/listaTabelasPersonalizadas`, { withCredentials: true,headers: { 'whitelabeltoken': this.whiteLabelToken }  }).then(function(res) {
        that.minhasTabelasPersonalizadas = [] 
        var r = res.data
        // console.log('r', r)
        if (r.length>0) {
          that.verIndicesMescladosGravados = true 
        }
      
        for (var i in r) {
          that.minhasTabelasPersonalizadas.push({ id: r[i].id, nome: r[i].nome })
        }
      })
    },
    selecionaTabelaMesclada () {
      var t = this.minhasTabelasMescladas.find( x => x.id == this.tabelaMescladaSel ).dados
      var t1 = JSON.parse(t) 
      
      this.multiIndexador = t1
    },
    inverteVerMesclado () {
      this.verIndicesMescladosGravados = !this.verIndicesMescladosGravados

      if (this.verIndicesMescladosGravados) {
       
      } else {
        this.multiIndexador = [
          {inicio: '', fim:'', id: 0},
          {inicio: '', fim:'', id: 0},
          {inicio: '', fim:'', id: 0},
          {inicio: '', fim:'', id: 0},
          {inicio: '', fim:'', id: 0}
        ]
        this.multiIndexadorInfo = { nome: '', id: 0, indices: [] } 
      }
    },
    enviaForm () {
      function convertProxyObjectToPojo(proxyObj) {
        // return Object.assign({}, proxyObj)
        return [
          { inicio: proxyObj[0].inicio, fim: proxyObj[0].fim, id: proxyObj[0].id },
          { inicio: proxyObj[1].inicio, fim: proxyObj[1].fim, id: proxyObj[1].id },
          { inicio: proxyObj[2].inicio, fim: proxyObj[2].fim, id: proxyObj[2].id },
          { inicio: proxyObj[3].inicio, fim: proxyObj[3].fim, id: proxyObj[3].id },
          { inicio: proxyObj[4].inicio, fim: proxyObj[4].fim, id: proxyObj[4].id }
        ]
      }

      var that = this
      

      if (this.modo_indexador=="um") {
        this.eventStore.enviaDados("info.indexador", this.selecionado)
        if (this.selecionado < 200) {
          this.eventStore.enviaDados("info.modo_indexador", this.modo_indexador)
        }
        
        this.close () 
      } 

      if (this.modo_indexador=="multi")  {
        // console.log('l: 288 - multi', this.verIndicesMescladosGravados)
        if (this.verIndicesMescladosGravados) {
          var t1 = this.minhasTabelasMescladas.find( x => x.id == this.tabelaMescladaSel )
          var t2 = convertProxyObjectToPojo(this.multiIndexador)
          var info = {
            id: this.tabelaMescladaSel,
            nome: t1.nome,
            indices: t2,
            idCalc: this.eventStore.idCalc 
          }

          axios.post(`${this.hostSOCKETCompleto}/salvaIndiceMesclado`, info, {withCredentials:true}).then(function(res) {
            that.eventStore.enviaDados('reset', '' ) 
          })
        } else {
          var info = this.multiIndexadorInfo 
          info.idCalc = this.eventStore.idCalc 
          info.indices = this.multiIndexador 

          axios.post(`${this.hostSOCKETCompleto}/salvaIndiceMesclado`, info, {withCredentials:true}).then(function(res) {
            that.eventStore.enviaDados('reset', '' )
          })
        }
        this.close () 
      }
      if (this.modo_indexador=="personal")  {
        // console.log('passando no personal liha 323')
        var nome1 = this.minhasTabelasPersonalizadas.find( x => x.id == this.selecionado ).nome
        this.eventStore.enviaDados("info.modo_indexador", this.modo_indexador)
        this.eventStore.enviaDados("info.indexador", this.selecionado)
        this.eventStore.enviaDados("info.indexadorPersonalizadoNome", nome1 )
        

        this.close () 
      }
    },
    classItemMenu (n) {
        if (n == this.selecionado) {
            // console.log('classItemMenu', n) 
            return "item_menu item_selecionado"
        } else {
            return "item_menu"
        }
    },
    setIndexador(n) {
        this.selecionado = n 
        this.enviaForm () 
    },
    sel_periodo( indexador1 ) {
      // console.log('indexador_idxxx',indexador1)
      var indexador = this.indices.find(function (el) { return el.id == indexador1 })
      if (typeof indexador === 'undefined') {
        return []
      }
      // console.log('indexador', indexador)
        var r = []
        var i1 = this.yyyymmdd2dia(indexador.inicio)
        var f1 = this.yyyymmdd2dia(indexador.maximo)

        for (var i = i1; this.dia2yyyymmddInt(i) <= this.dia2yyyymmddInt(f1); i = this.somaMes(i)) {
            r.push(i)
        }
        return r
        // return [ '01/01/2000', '01/02/2000',  '01/03/2000']
    },
    mudaMultiIndexador (index) {
      var indexador_id = this.multiIndexador[index].id 
      var indexador = this.indices.find(function (el) { return el.id == indexador_id })
      this.multiIndexador[index].inicio = this.yyyymmdd2dia( indexador.inicio )
      this.multiIndexador[index].fim = this.yyyymmdd2dia( indexador.maximo )
    },
    mudaInicioIndexador (index) {
      if (index>0) {
        // this.multiIndexador[index-1].fim = this.diminuiMes( this.multiIndexador[index].inicio )
        this.multiIndexador[index-1].fim = this.multiIndexador[index].inicio
      }
    }
  },
  computed: {
    indices_filtrados () {
        var that = this
        
        if (!this.busca) {
            return this.indices 
        }

        var r = this.indices.filter(function (el) {
            return el.str.toLowerCase().indexOf(that.busca.toLowerCase()) > -1
        })

        return r
    },
    indices_mesclavel () {
        var r =  this.indices.filter(function (el) {
            return el.mesclavel > 0 
        })
        r.unshift({ id: 0, str: 'Nenhum' })
        return r
    },
    hostAJS () {
        return this.eventStore.hostAJS   
    },
    whiteLabelToken () {
      return this.eventStore.whiteLabelToken   
    },
    hostSOCKET () {
        return this.eventStore.hostSOCKET   
    },
    pastaServidor () {
        return this.eventStore.pastaServidor   
    },
    hostSOCKETCompleto () {
        return this.eventStore.hostSOCKET+this.eventStore.pastaServidor
    },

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
  width: 620px;
  min-height: 400px;
}

.div_lista {
    width: 100%;
    height: 260px;
    overflow: auto;
    /* border: 1px #ddd solid;
    border-radius: 5px; */
}
.tabela1 {
  border: 1px #ddd solid;
  width: 100%;
  border-spacing: 0px;
  border-collapse: collapse;
}

.tabela1  td {
  padding: 8px;
  text-align: left;
  vertical-align: top;
  cursor: pointer;
}

.item_menu :hover {
  background-color: #b6cfe0;
  color: #000;
  border-radius: 5px;
}

.item_selecionado {
    background-color: #ddd;
    color: #333;
    border-radius: 5px;
    font-weight: bold;
}

.input_busca {
    border: 1px solid #ddd;
    width:100%;
    padding: 3px;
    border-radius: 4px;
    margin-bottom: 4px; 
    height: 30px;
    line-height: 24px;   
}

.input_select {
  border: 1px solid #ddd;
    width:100%;
    padding: 3px;
    border-radius: 4px;
    margin-bottom: 4px; 
    height: 30px;
    line-height: 24px;   
}

.tabelinha_alinha_link table {
  width: 800px !important;
  margin:0px;

}

.tabelinha_alinha_link td:nth-child(1) {
  text-align: left;
  width: 520px;
}

.tabelinha_alinha_link td:nth-child(2) {
  text-align: right;
  width: 100px;
}

.tabelinha_alinha_link a {
  color: blue;
  text-decoration: underline;
  cursor: pointer;
}


</style> 