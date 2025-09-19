<template>
  <div class="div1">
    <div class="div2">
      <p class="tituloItens">Informações para efetuar o cálculo</p>


      <div class="avisoAssinatura" v-if="eventStore.permissao =='v'">
        <b>Você tem apenas permissão para visualizar este cálculo </b>
      </div>


      <table class="infoCalculos">
     <tr>
          <td>Nome:</td>
          <td><input @focusin="entrando('info.nome')" type="text" v-model="eventStore.infoCalc.nome" name="info.nome" @change="alteraValor" style="width: 90%;" :disabled="eventStore.permissao!='e'" :class="classe('info.nome')"  /></td>
        </tr>
        <tr>
          <td>Descrição:</td>
          <td><textarea  @focusin="entrando('info.descricao')" :class="classe('info.descricao')"  v-model="eventStore.infoCalc.descricao" name="info.descricao" @change="alteraValor" class="campo_input" rows="4" style="width:90%;" :disabled="eventStore.permissao!='e'" /></td>
        </tr>



        <tr>
          <td style="vertical-align: top;">Índice:</td>

          <td v-if="eventStore.infoCalc.modo_indexador =='um'">
            <div v-if="indiceSelecionado.str == ''  " style="color: red;">
              Selecione um novo índice para correção
            </div>
   
            <span class="clicavel"  @click="showModal('mIndexador')" >{{ indiceSelecionado.str}}   <font-awesome-icon icon="gear"  /></span>
            <br />

<!-- {{  indiceSelecionado }} -->


          <div v-if="eventStore.infoCalc.indexador > 1000 && indiceSelecionado.str != ''  ">
            <!-- {{  eventStore.infoCalc.resumoTJ }} -->
            <table class="tabelinha2">
              <tr>
                  <th>Inicio</th>
                  <th>Fim</th>
                  <th>Índice</th>
                </tr>
              <tbody v-for="i in eventStore.infoCalc.resumoTJ  ">
                <tr>
                  <td>{{ mesAno2dia(i.inicio) }}</td>
                  <td>{{ mesAno2dia(i.fim) }}</td>
                  <td>{{  (i.desc) ? i.desc : indiceNome( i.indexador )  }}</td>
                  <!-- <td>{{ i }}</td> -->
                </tr>
              </tbody>
            </table>
            <br />
          </div>

            <span v-if="eventStore.infoCalc.indexador != 23 && eventStore.infoCalc.indexador != 24 && eventStore.infoCalc.indexador != 72 && (eventStore.infoCalc.indexador < 200 || eventStore.infoCalc.indexador >= 1000)">
            <input type="checkbox"  v-model="eventStore.infoCalc.calc_selic" name="info.calc_selic" @change="alteraValorCheckbox"  />  Utilizar SELIC a partir de 
            <select class="select1" v-model="eventStore.infoCalc.selic_inicio" name="info.selic_inicio" @change="alteraValor"  style="width: 80px;"  :disabled="eventStore.permissao!='e' || !eventStore.infoCalc.calc_selic">
              <option v-for="m in listaMesesSelic" :value="'01/'+mesAno2dia(m)">{{ mesAno2dia(m)}}</option>
            </select>
            (de acordo com a EC 113)
            </span>
          </td>

          <td v-if="eventStore.infoCalc.modo_indexador =='multi'">
            <span class="clicavel"  @click="showModal('mIndexador')" >{{ eventStore.infoCalc.multiIndexador.nome }}   <font-awesome-icon icon="gear"  /></span>
            <table class="tabelinha">
              <tr>
                  <th>Inicio</th>
                  <th>Fim</th>
                  <th>Índice</th>
                </tr>
              <tbody v-for="i in multiIndicesFiltrado  ">
                <tr>
                  <td>{{ i.inicio }}</td>
                  <td>{{ i.fim }}</td>
                  <td>{{ indiceNome( i.id )  }}</td>
                </tr>
              </tbody>
            </table>
          </td>


          <td v-if="eventStore.infoCalc.modo_indexador =='personal'">
            <span class="clicavel"  >  {{ eventStore.infoCalc.indexadorPersonalizadoNome }} <font-awesome-icon icon="gear"  /></span>
          </td>


        </tr>

        <tr>
          <td>Data de Atualização:</td>
          <td  v-if="eventStore.permissao=='e'">
              <inputData 
              name="info.dia_atualiza"   
              v-model="eventStore.infoCalc.dia_atualiza" 
              :errado="eventStore.infoCalc.diaAtualizacaoErro != ''" @change="alteraValor" 
              :backgroudCampo="fundoCampo('info.dia_atualiza')" 
              /> {{ eventStore.infoCalc.diaAtualizacaoErro  }}

          </td>
          <td  v-else>{{ eventStore.infoCalc.dia_atualiza}}</td>
        </tr>

        <tr v-if="indiceSelecionado.tipo_calculo=='perc'">
          <td>Cálculo de atualização pró-rata?</td>
          <td>
            <input name="opc10" type="radio" v-model="info.calc_perc_prorata" value="1" @change="alteraValorRadio($event, 'info.calc_perc_prorata')" :checked="eventStore.infoCalc.calc_perc_prorata=='1'" :disabled="eventStore.permissao!='e'" /> Sim 
            <input name="opc10" type="radio" v-model="info.calc_perc_prorata" value="0" @change="alteraValorRadio($event, 'info.calc_perc_prorata')" :checked="eventStore.infoCalc.calc_perc_prorata=='0'" :disabled="eventStore.permissao!='e'" /> Não
          </td>
        </tr>
        <tr v-if="indiceSelecionado.tipo_calculo=='perc'">
          <td>Utilizar índices negativos:</td>
          <td>
            <input name="opc12" type="radio" v-model="info.calc_perc_indice_neg" value="1" @change="alteraValorRadio($event, 'info.calc_perc_indice_neg')" :checked="eventStore.infoCalc.calc_perc_indice_neg=='1'" :disabled="eventStore.permissao!='e'" /> Sim 
            <input name="opc12" type="radio" v-model="info.calc_perc_indice_neg" value="0" @change="alteraValorRadio($event, 'info.calc_perc_indice_neg')" :checked="eventStore.infoCalc.calc_perc_indice_neg=='0'" :disabled="eventStore.permissao!='e'" /> Não
          </td>
        </tr>


        <tr>
          <td>Metodologia para abater valores:</td>
          <td>
            Para abater valores basta digitá-los com sinal negativo após digitar o valor. Exemplo: 1000- <br />
            <br />Selecione abaixo a metodologia para abater valores:<br />
            <input name="opc11" type="radio" v-model="info.calc_abater_valores" value="false" @change="alteraValorRadio($event, 'info.calc_abater_valores')" :checked="eventStore.infoCalc.calc_abater_valores==false" :disabled="eventStore.permissao!='e'" /> Abater valores das parcelas no decorrer do cálculo  <br />
            <input name="opc11" type="radio" v-model="info.calc_abater_valores" value="true" @change="alteraValorRadio($event, 'info.calc_abater_valores')" :checked="eventStore.infoCalc.calc_abater_valores==true || eventStore.infoCalc.calc_abater_valores=='true'" :disabled="eventStore.permissao!='e'" /> Abater valores somente no final do cálculo, após honorários, multas e juros.

          </td>
        </tr>


        <tr v-if="eventStore.permissao=='e'"> 
          <td>Formato da impressão:</td>
          <td>
            <input type="radio" v-model="info.calc_modo_impressao" value="e" @change="alteraValorRadio($event, 'info.calc_modo_impressao')" :checked="eventStore.infoCalc.calc_modo_impressao=='e'"  /> Memória de cálculo completa <br />
            <input type="radio" v-model="info.calc_modo_impressao" value="m" @change="alteraValorRadio($event, 'info.calc_modo_impressao')" :checked="eventStore.infoCalc.calc_modo_impressao=='m'" /> Demonstrar a evolução mês a mês <br />
            <input type="radio" v-model="info.calc_modo_impressao" value="c" @change="alteraValorRadio($event, 'info.calc_modo_impressao')" :checked="eventStore.infoCalc.calc_modo_impressao=='c'"  /> Diagramado em colunas 
          </td>
        </tr>
        <tr v-if="eventStore.permissao=='e'">
          <td></td>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_ordem" name="info.calc_ordem" @change="alteraValorCheckbox" /> Colocar os valores em ordem cronológica</td>
        </tr>

        <tr v-if="eventStore.permissao=='e'">
          <td colspan="4">
            <table  class="tabelinha1">



        <tr>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_jurosm" name="info.calc_jurosm" @change="alteraValorCheckbox"  /> Juros moratórios <span @click="showModal('mJurosMoratorios')"> <font-awesome-icon icon="gear" class="clicavel" /> </span> </td>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_honorarios" name="info.calc_honorarios" @change="alteraValorCheckbox"  /> Honorários <span @click="showModal('mHonorarios')"><font-awesome-icon icon="gear" class="clicavel" /></span></td>
   
        </tr>

        <tr>
          <td><input type="checkbox" v-model="eventStore.infoCalc.calc_jurosc" name="info.calc_jurosc" @change="alteraValorCheckbox" /> Juros compensatórios <span @click="showModal('mJurosCompensatorios')"> <font-awesome-icon icon="gear" class="clicavel" /> </span></td>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_sucumbencia" name="info.calc_sucumbencia" @change="alteraValorCheckbox"  /> Honorários de sucumbência <span @click="showModal('mSucumbencias')"> <font-awesome-icon icon="gear" class="clicavel" /> </span></td>
        </tr>

        <tr>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_multa" name="info.calc_multa" @change="alteraValorCheckbox" /> Multa <span @click="showModal('mMulta')"> <font-awesome-icon icon="gear" class="clicavel" /> </span></td>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_custas" name="info.calc_custas" @change="alteraValorCheckbox"  /> Custas <span @click="showModal('mCustas')"> <font-awesome-icon icon="gear" class="clicavel" /> </span></td>

        </tr>

        <tr>
          <td><input type="checkbox"  v-model="eventStore.infoCalc.calc_multa_ncpc" name="info.calc_multa_ncpc" @change="alteraValorCheckbox" /> Multa do art. 523 NCPC <span @click="showModal('mMulta523')"> <font-awesome-icon icon="gear" class="clicavel" /> </span> </td>
          <td></td>
        </tr>


      </table>
          </td>
        </tr>

      </table>

    </div>

    <br />
    <div class="div2" style="margin-top: 20px;">
      <p class="tituloItens">Valores para atualizar</p>
      <table class="listaCalculos">
         <tr>
  
          <th style="line-height: 60px;">Descrição</th>
          <th>Data</th>
          <th>Valor</th>
          <th class="coluna_resultado">Valor Corrigido</th>
          <th v-if="eventStore.infoCalc.calc_jurosm">
              Juros <br/>Moratórios
          </th>
          <th v-if="eventStore.infoCalc.calc_jurosc" >
              Juros <br/>Compensatórios
          </th>    
          <th  v-if="eventStore.infoCalc.calc_multa">
              Multa
          </th> 
          <th  v-if="eventStore.infoCalc.calc_selic">
              Selic
          </th> 
          <th  v-if="eventStore.infoCalc.calc_honorarios">
              Honorários
          </th> 


          <th v-if="eventStore.infoCalc.calc_selic || eventStore.infoCalc.calc_multa || eventStore.infoCalc.calc_jurosc || eventStore.infoCalc.calc_jurosm || eventStore.infoCalc.calc_honorarios " class="coluna_resultado">Total</th>
          <th>Opções</th>
        </tr> 
        <tbody v-for="(item, index) in listaCalc(false)">
          <tr> 

            <td v-if="eventStore.permissao=='e'">
              <!-- [{{  item.id  }}] -->
              <input v-model='eventStore.listaCalc[item.posicao].desc'  :name="'lista.'+item.posicao+'.desc'" @change="alteraValor"  :class="classe('lista.'+item.posicao+'.desc')"   @focusin="entrando('lista.'+item.posicao+'.desc')"  />
            </td>
            <td v-if="eventStore.permissao!='e'">
             {{ eventStore.listaCalc[item.posicao].desc }} 
            </td>           
            
            <td  v-if="eventStore.permissao=='e'">
              <table class="microTabelaDia">
                <tr>
                  <td>
                    <inputData 
                      v-model="eventStore.listaCalc[item.posicao].dia"  
                      :name="'lista.'+item.posicao+'.dia'"
                      @change="alteraValor" 
                      :errado="(eventStore.listaCalc[item.posicao].dia != '') && (eventStore.listaCalc[item.posicao].diaErro != 0 && (eventStore.listaCalc[item.posicao].diaErro!=4)) ? 1 : 0" 
                      :backgroudCampo="fundoCampo('lista.'+item.posicao+'.dia')" 
                      /> 
                  </td>
                  <td style="width: 20px;">
                    <div v-if="eventStore.listaCalc[item.posicao].diaErro>0 && (eventStore.listaCalc[item.posicao].diaErro!=40)" class="tooltip" >
                      <font-awesome-icon icon="triangle-exclamation" class="exclamacao"  />
                      <span class="tooltiptext">{{ diaErroStr(eventStore.listaCalc[item.posicao].diaErro) }}</span>
                    </div>
                  </td>
                </tr>
              </table>

            </td>
            <td v-else>
              {{ eventStore.listaCalc[item.posicao].dia }}  
            </td>


            <td v-if="eventStore.permissao=='e'">
              <inputNum  
                :valor='item.valor'  
                :name="'lista.'+item.posicao+'.valor'" 
                @change="alteraValor" 
                :backgroudCampo="fundoCampo('lista.'+item.posicao+'.valor')"  
                />
            
            </td>
            <td v-else>{{ formataNum(eventStore.listaCalc[item.posicao].valor,2) }}</td>
            
            <td v-if="eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>
            <td v-if="!eventStore.listaCalc[item.posicao].loading">
              <div v-if="eventStore.listaCalc[item.posicao].diaErro==5" class="exclamacao2" @click="goToPrecos()">
                      Assine Agora
              </div>
              <div v-else>
                {{ formataNum( item.resultado_atualizacao, 2)  }}
              </div>
            </td>



            <td v-if="eventStore.infoCalc.calc_jurosm && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>

            <td v-if="eventStore.infoCalc.calc_jurosm && !eventStore.listaCalc[item.posicao].loading">

        
                {{ formataNum( item.resultado_jurosm, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_jurosm_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mJurosMIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_jurosm(item)" /> 
                </span>
                 
         
            </td>


            <td v-if="eventStore.infoCalc.calc_jurosc && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>


            <td v-if="eventStore.infoCalc.calc_jurosc && !eventStore.listaCalc[item.posicao].loading" >

                {{ formataNum( item.resultado_jurosc, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_jurosc_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mJurosCIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_jurosc(item)" /> 
                </span>
         
            </td>


            <td v-if="eventStore.infoCalc.calc_multa && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>
        
            <td v-if="eventStore.infoCalc.calc_multa  && !eventStore.listaCalc[item.posicao].loading" >
         
        
                {{ formataNum( item.resultado_multa, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) && item.resultado_multa_percentual!='xx' ">
                  {{  formataNum( item.resultado_multa_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mMultaIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_multa(item)" /> 
                </span>
             
            </td>




            <td v-if="eventStore.infoCalc.calc_selic && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>
        
            <td v-if="eventStore.infoCalc.calc_selic  && !eventStore.listaCalc[item.posicao].loading" >
         
        
                {{ formataNum( item.resultado_selic, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) && item.resultado_selic_percentual!='xx' ">
                  {{  formataNum( item.resultado_selic_percentual, 2)  }}%
                </span>

             
            </td>










            <td v-if="eventStore.infoCalc.calc_honorarios && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>
            <td v-if="eventStore.infoCalc.calc_honorarios && !eventStore.listaCalc[item.posicao].loading">
            
        
                {{ formataNum( item.resultado_honorarios, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_honorarios_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mHonorariosIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_honorarios(item)" /> 
                </span>
     
            </td> 

            <td v-if="(eventStore.infoCalc.calc_multa || eventStore.infoCalc.calc_jurosc || eventStore.infoCalc.calc_jurosm || eventStore.infoCalc.calc_honorarios) && eventStore.listaCalc[item.posicao].loading">
              <img src="../assets/spinner-2.gif" style="width: 20px;" alt="loading">
            </td>
            <td v-if="(eventStore.infoCalc.calc_selic || eventStore.infoCalc.calc_multa || eventStore.infoCalc.calc_jurosc || eventStore.infoCalc.calc_jurosm || eventStore.infoCalc.calc_honorarios) && !eventStore.listaCalc[item.posicao].loading">
              {{ formataNum( item.resultado_total, 2) }} 
            </td>


            <td >
                <font-awesome-icon @click="inverteValor(item.id)" icon="circle-plus" class="botao_somar" v-if="item.valor>=0" />
                <font-awesome-icon @click="inverteValor(item.id)" icon="circle-minus" class="botao_diminuir" v-if="item.valor<0" />
                <font-awesome-icon icon="circle-xmark" class="botao_del clicavel" @click="delItemLista(item.id)" />
            </td>

          </tr>
        </tbody>


        <tr><td colspan=10 style="text-align: center;">
          <button class="botao_add" @click="addItemLista(false)">Adicionar valores (6)</button>
        </td></tr>
      </table>
    <!-- </div> -->


    <div v-if="eventStore.infoCalc.calc_custas" >
      <p class="tituloItens">Custas</p>
      <table class="listaCalculos">
         <tr>
  
          <th style="line-height: 60px;">Descrição</th>
          <th>Data</th>
          <th>Valor</th>
          <th class="coluna_resultado">Valor Corrigido</th>
          <th v-if="eventStore.infoCalc.calc_jurosm">Juros <br/>Moratórios</th>
          <th v-if="eventStore.infoCalc.calc_jurosc" >Juros <br/>Compensatórios</th>    
          <th v-if="eventStore.infoCalc.calc_multa" >Multa</th> 
          <th v-if="eventStore.infoCalc.calc_selic" >Selic</th> 
          <th v-if="eventStore.infoCalc.calc_honorarios" >Honorários</th> 
          <th v-if="eventStore.infoCalc.calc_selic || eventStore.infoCalc.calc_multa || eventStore.infoCalc.calc_jurosc || eventStore.infoCalc.calc_jurosm || eventStore.infoCalc.calc_honorarios" class="coluna_resultado">Total</th>
          <th>Opções</th>
        </tr> 
        <tbody v-for="(item, index) in listaCalc(true)">
          <tr> 
            <!--  tava comentado <td>{{ item.posicao }}{{ item.custas }}</td> -->
           <td v-if="eventStore.permissao=='e'">
            <!-- [{{  item.id  }}]  -->
              <input v-model='eventStore.listaCalc[item.posicao].desc'  :name="'lista.'+item.posicao+'.desc'" @change="alteraValor" @focusin="entrando('lista.'+item.posicao+'.desc')" />
            </td>
            <td v-if="eventStore.permissao!='e'">
             {{ eventStore.listaCalc[item.posicao].desc }} 
            </td>           
            
            
            <td  v-if="eventStore.permissao=='e'">


              <table class="microTabelaDia">
                <tr>
                  <td>
                    <inputData v-model="eventStore.listaCalc[item.posicao].dia"  :name="'lista.'+item.posicao+'.dia'" @change="alteraValor" 
                    :errado="(eventStore.listaCalc[item.posicao].dia != '') && (eventStore.listaCalc[item.posicao].diaErro != 0 && (eventStore.listaCalc[item.posicao].diaErro!=4)) ? 1 : 0" 
                    /> 
                  </td>
                  <td style="width: 20px;">
                    <div v-if="eventStore.listaCalc[item.posicao].diaErro>0 && (eventStore.listaCalc[item.posicao].diaErro!=4)" class="tooltip" >
                      <font-awesome-icon icon="triangle-exclamation" class="exclamacao"  />
                      <span class="tooltiptext">{{ diaErroStr(eventStore.listaCalc[item.posicao].diaErro) }}</span>
                    </div>
                  </td>
                </tr>
              </table>

            </td>
            <td v-else>
              {{ eventStore.listaCalc[item.posicao].dia }}  
            </td>


            <td v-if="eventStore.permissao=='e'">
              <inputNum  :valor='eventStore.listaCalc[item.posicao].valor'  :name="'lista.'+item.posicao+'.valor'" @change="alteraValor"   /></td>
            <td v-else>{{ formataNum(eventStore.listaCalc[item.posicao].valor,2) }}</td>

            <td>{{ formataNum( item.resultado_atualizacao, 2)  }}</td>



            <td v-if="eventStore.infoCalc.calc_jurosm" >
         
        
                {{ formataNum( item.resultado_jurosm, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_jurosm_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mJurosMIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_jurosm(item)" /> 
                </span>
                 
    
            </td>

            <td v-if="eventStore.infoCalc.calc_jurosc" >
          
        
                {{ formataNum( item.resultado_jurosc, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_jurosc_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mJurosCIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_jurosc(item)" /> 
                </span>
                 
   
            </td>


            <td v-if="eventStore.infoCalc.calc_multa" >
     
        
                {{ formataNum( item.resultado_multa, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_multa_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mMultaIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_multa(item)" /> 
                </span>
       
            </td>

            <td v-if="eventStore.infoCalc.calc_selic" >
               {{ formataNum( item.resultado_selic, 2) }} <br />
              <span class='letra_menor' v-if="linhaComCalculo(item) ">
                {{  formataNum( item.resultado_selic_percentual, 2)  }}%
              </span>
          </td>


            <td v-if="eventStore.infoCalc.calc_honorarios">
              
        
                {{ formataNum( item.resultado_honorarios, 2) }} <br />
                
                <span class='letra_menor' v-if="linhaComCalculo(item) ">
                  {{  formataNum( item.resultado_honorarios_percentual, 2)  }}%
                </span>
                &nbsp;
                <span @click="showModal('mHonorariosIndividual', item.id)" v-if="linhaComCalculo(item)"> 
                  <font-awesome-icon icon="gear" :class="fpequena_engrenagem_honorarios(item)" /> 
                </span>

            </td> 


            <td v-if="eventStore.infoCalc.calc_selic || eventStore.infoCalc.calc_multa || eventStore.infoCalc.calc_jurosc || eventStore.infoCalc.calc_jurosm || eventStore.infoCalc.calc_honorarios">
              {{ formataNum( item.resultado_total, 2) }} 
            </td>


            <td >
                <font-awesome-icon @click="item.valor = item.valor * -1" icon="circle-plus" class="botao_somar" v-if="item.valor>=0" />
                <font-awesome-icon @click="item.valor = item.valor * -1" icon="circle-minus" class="botao_diminuir" v-if="item.valor<0" />
                <font-awesome-icon icon="circle-xmark" class="botao_del clicavel" @click="delItemLista(item.id)" />
            </td>

          </tr>
        </tbody>

        <tr><td colspan=10 style="text-align: center;">
          <button class="botao_add" @click="addItemListaCustas">Adicionar custas (6)</button>
        </td></tr>
      </table>
    </div>

    <p class="tituloItens">Totais e resumo</p>
      <table class="listaCalculos2">
        <tr style="font-weight: bold;">
          <td></td>
          <td v-if="eventStore.infoCalc.calc_custas">Valores</td>
          <td v-if="eventStore.infoCalc.calc_custas">Custas</td>
          <td>Total</td>
        </tr>

        <tr>
          <td>Valores atualizados</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_atualizacao, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_atualizacao, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_atualizacao + eventStore.infoCalc.soma_custas_atualizacao, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_jurosm">
          <td>Juros moratórios</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_jurosm, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_jurosm, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_jurosm + eventStore.infoCalc.soma_custas_jurosm, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_jurosc">
          <td>Juros compensatórios</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_jurosc, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_jurosc, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_jurosc + eventStore.infoCalc.soma_custas_jurosc, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_multa">
          <td>Multa</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_multa, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_multa, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_multa + eventStore.infoCalc.soma_custas_multa, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_selic">
          <td>Selic</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_selic, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_selic, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_selic + eventStore.infoCalc.soma_custas_selic, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_honorarios">
          <td>Honorários</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_resultado_honorarios, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_custas_honorarios, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_resultado_honorarios + eventStore.infoCalc.soma_custas_honorarios, 2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_sucumbencia">
          <td>Honorários de sucumbência</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td>{{ formataNum( eventStore.infoCalc.valor_honorarios_sucumbencia,2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_multa_ncpc">
          <td>Multa do art. 523 NCPC</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td>{{ formataNum( eventStore.infoCalc.valor_multa_ncpc,2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_multa_ncpc  && eventStore.infoCalc.multa523.honorarios523_a_parte">
          <td>Honorários ref. a multa art. 523 NCPC</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td v-if="eventStore.infoCalc.calc_custas">-</td>
          <td>{{ formataNum( eventStore.infoCalc.valor_honorarios_ncpc,2) }}</td>
        </tr>

        <tr v-if="eventStore.infoCalc.calc_abater_valores==true || eventStore.infoCalc.calc_abater_valores=='true'">
          <td>Deduções / abatimentos</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_deducoes_atualizacao,2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">0,00</td>
          <td>{{ formataNum( eventStore.infoCalc.soma_deducoes_atualizacao + eventStore.infoCalc.soma_deducoes_selic ,2) }}</td>
        </tr>
        
        <tr style="font-weight: bold;">
          <td>Total</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_final_resultado, 2) }}</td>
          <td v-if="eventStore.infoCalc.calc_custas">{{ formataNum( eventStore.infoCalc.soma_final_custas, 2) }}</td>
          <td>{{ formataNum( eventStore.infoCalc.totalzao,2) }}</td>
        </tr>

      </table>

      </div>
  </div>
</template>

<script >
  import { useEventStore } from '../store/EventStore'
  import inputData from './inputData.vue'
  import inputNum from './inputNum.vue'
  import Func from '../plugins/func' 
  import axios from 'axios'  

  import tabteste from './tabteste.vue'
  import calcUtil from '../plugins/calcUtil'

  export default {
    name: 'formularioAtualiza',
    setup() {
      const eventStore = useEventStore() 

      let urlParams = new URLSearchParams(window.location.search);
      var idCalc = urlParams.get('id')

      eventStore.setID( idCalc )
      eventStore.getListaUsuarios( idCalc )

      return {
        eventStore 
      }
    },
    mixins: [Func,calcUtil], 
    mounted () {
      var that = this 
      let fim = this.dia2intMesAno( this.diaHoje() )
      for (var i=23941; i<=fim; i++) {
        this.listaMesesSelic.push(i)
      }

      axios.get(`${this.hostAJS}/listaTabelasAtualiza`, { withCredentials: true,headers: { 'whitelabeltoken': this.whiteLabelToken } }).then(function(res) {
        that.indices = [
        { id: 73, str: 'BTN' }, { id: 42, str: 'IPC (IBGE)' },
        ] 
        var r = res.data
        for (var i in r) {
          that.indices.push(
            { id: r[i].indice, 
              str: r[i].nome, 
              maximo: r[i].maximo, 
              inicio: r[i].inicio, 
              tipo_calculo: r[i].calculo 
            })
        }
      })
    },
    components: { inputData, inputNum, tabteste }, 
    data() {
      return {
        listaMesesSelic: [],
        info: { 
          nome: '', 
          dia_atualiza: '', 
          indice: this.eventStore.infoCalc.indexador, 
          modo_indexador: 'um',
          calc_jurosm: false, 
          calc_jurosc: false, 
          calc_multa: false, 
          calc_multa523: false, 
          calc_sucumbencia: false, 
          calc_custas: false,
          calc_perc_prorata: '0',
          calc_honorarios: false, 
          calc_perc_indice_neg: '0',
          calc_modo_impressao: 'e',
          multiIndexadorInfo: { },
        },
        vr_desc: '',
        vr_dia: '',
        vr_valor: '',
        ultimoIdDel: -1,
        indices: [ ]
      }
    },
    methods: {      
      goToPrecos () {
        window.location.href = 'https://debit.com.br/precos'
      },
      entrando (campo) {
        // console.log('entrando: ', campo)
        this.eventStore.enviaPosicao(campo)
      },
      fundoCampo(campo) {
        for (var i in this.eventStore.usuariosConectados) {
          var e = this.eventStore.usuariosConectados[i]
          if (e == campo) return true; 
        }
        return false
      },
      classe (item) {
        if (this.fundoCampo( item ) ) {
              return "campo_input fundoAtivo"
        }
        return "campo_input"
      },
      marcarTudoLoading() {
        for (var x in this.eventStore.listaCalc) {
            this.eventStore.listaCalc[x].loading = true
          }
      },
      alteraValor (evt) {
        var name = evt.target.name 
        var value = evt.target.value 
        var listinha = evt.target.name.split('.')
      
        if (listinha[0] == "lista" && (listinha[2] == "valor" || listinha[2] == "dia")) {
          this.eventStore.listaCalc[listinha[1]].loading = true
        }

        if (listinha[0] == "info") {
          this.marcarTudoLoading() 
        }

        if (name.indexOf(".valor") > 0) {
          value = this.limpaNum(value)
          value = parseFloat(value)
        }

        this.eventStore.enviaDados(name, value)
      },
      alteraValorCheckbox (evt) {
        var name = evt.target.name  
        var value = evt.target.checked 
        this.marcarTudoLoading()
        this.eventStore.enviaDados(name, value)
      },
      alteraValorRadio (evt, nome) {
        var name = nome  
        var value = evt.target.value  
        // console.log('evt.target', name, value)
        this.marcarTudoLoading()
        this.eventStore.enviaDados(name, value)
      },
      inverterSinal (item) {
        return item.valor *= -1;
      },
      addItemLista () {
        this.eventStore.enviaDados( 'addItemLista', 0)
      },
      addItemListaCustas () {
        this.eventStore.enviaDados( 'addItemListaCustas', 0)
      },
      addItemTab( pos) {

        // if (pos==(this.eventStore.listaCalc.length-1)) {
        //   this.addItemLista () 
        // } 
      },
      delItemLista (index) {
        if (this.ultimoIdDel != index) {
          this.ultimoIdDel = index
          this.eventStore.enviaDados('delItemLista',index)
        }
      },
      inverteValor (index) {
        if (this.ultimoIdDel != index) {
          this.eventStore.enviaDados('inverteValor',index)
        }
      },
      showModal (referencia, payload) {
        this.$parent.$refs[referencia].openModal (payload) 
      },
      diaErroStr( n ) {
        if ( n == 1 ) return "Data incorreta"
        if ( n == 2 ) return "Data posterior a data de atualização"
        if ( n == 3 ) return "Data anterior a criação do indexador"
        if ( n == 4 ) return "Data da atualização anterior a data do valor"
        if ( n == 5 ) return "Necessário ser assinante para ver o resultado"
        return "Erro"
      },
      
      fpequena_engrenagem_jurosm(item) {
        if (!this.eventStore.infoCalc.calc_jurosm) {
          return "engrenagem_transparente"
        }
        if (typeof item.juros_moratorios ==='undefined') {
          return "pequena_engrenagem"
        }
        if (item.juros_moratorios.modo==1) {
          return "pequena_engrenagem_vermelho"
        }
        if (item.juros_moratorios.modo==2) {
          return "pequena_engrenagem_verde"
        }
        return "pequena_engrenagem"
      },
      fpequena_engrenagem_jurosc(item) {
        if (!this.eventStore.infoCalc.calc_jurosc) {
          return "engrenagem_transparente"
        }
        if (typeof item.juros_compensatorios ==='undefined') {
          return "pequena_engrenagem"
        }
        if (item.juros_compensatorios.modo==1) {
          return "pequena_engrenagem_vermelho"
        }
        if (item.juros_compensatorios.modo==2) {
          return "pequena_engrenagem_verde"
        }
        return "pequena_engrenagem"
      },
      fpequena_engrenagem_multa(item) {
        if (!this.eventStore.infoCalc.calc_multa) {
          return "engrenagem_transparente"
        }
        if (typeof item.multa ==='undefined') {
          return "pequena_engrenagem"
        }
        if (item.multa.modo==1) {
          return "pequena_engrenagem_vermelho"
        }
        if (item.multa.modo==2) {
          return "pequena_engrenagem_verde"
        }
        return "pequena_engrenagem"
      },
      fpequena_engrenagem_honorarios(item) {
        if (typeof item.honorarios ==='undefined') {
          return "pequena_engrenagem"
        }
        if (item.honorarios.modo==3) {
          return "pequena_engrenagem_vermelho"
        }
        return "pequena_engrenagem"
      },
      linhaComCalculo( item ) {
        return (item.dia.length==10 && item.valor!=0)
      },
      indiceNome( n ) {
        var x = this.indices.find( indice => indice.id == n)
        if (!x) {
          x = {str: ""} 
        }
        return x.str 
      },   
      listaCalc (somenteCustas) {
        var r = [] 

        if (!somenteCustas) {
          for (var i in this.eventStore.listaCalc) {
            var item = this.eventStore.listaCalc[i]
            if ((typeof item.custas === 'undefined') || (item.custas==false) ) {
              item.posicao = i 
              // console.log('somenteCustas', somenteCustas)
              // console.log('somenteCustas item',i, somenteCustas,  item.custas)
              r.push(item)
            }
          }
        } else {
          // console.log('this.eventStore.listaCalc', this.eventStore.listaCalc)
          for (var i in this.eventStore.listaCalc) {
            var item = this.eventStore.listaCalc[i]
            if (item.custas==true) {
              item.posicao = i 
              r.push(item)
            }
          }
        }
        
        return r 
      }
   },
   computed: {
      indiceSelecionado () {
        var x = this.indices.find( indice => indice.id == this.eventStore.infoCalc.indexador)
        if (!x) {
          x = {id: 0, str: "", inicio: "", maximo: "", tipo_calculo: "moeda"} 
        }
        return x 
      },
      numCols () {
        var n = 0
        if (this.eventStore.infoCalc.calc_jurosm) n++
        if (this.eventStore.infoCalc.calc_jurosc) n++
        if (this.eventStore.infoCalc.calc_multa) n++
        if (this.eventStore.infoCalc.calc_honorarios) n++
        if (n>0) n++ // para incluir a coluna do total
        return n +3;
      },
      multiIndicesFiltrado () {
        return this.eventStore.infoCalc.multiIndexador.indices.filter( indice => indice.id >0)
      },
      tipoCalculo () {
        // var indexador = this.eventStore.infoCalc.indexador
        return "perc"
      },
      whiteLabelToken () {
        return this.eventStore.whiteLabelToken   
      },
      hostAJS () {
        return this.eventStore.hostAJS   
      },
      assinante () {
        return  this.eventStore.assinante   
      },
   }
  }

</script>

<style scoped>
.div1 {
  background-color: #edf1f5;
  /* width: 100%; */
  text-align: center;
  padding: 20px;
  border-radius: 10px;
}

.div2 {
  background-color: #fff;
  display: inline-block;

  text-align: center;
  padding: 20px;
  border-radius: 10px;
  margin: 0 auto;

}

.divEspacamento {
  height: 80px;
}

.avisoAssinatura {
  background-color: hsl(46, 77%, 83%);
  width: 100%;
  text-align: center;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  color: #222;
}

.avisoAssinatura a {
  color: #000;
  font-weight: bold;
}

.infoCalculos {
  border: 1px #ddd solid;
  min-width: 800px;
  border-spacing: 0px;
  border-collapse: collapse;
  background-color: #FFF;
  margin: 0 auto;
  /* border-radius: 10px; */
}

.infoCalculos  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: left;
}

.infoCalculos input {
  border: 1px #DDD solid;
  padding: 3px;
  border-radius: 4px;
}

.listaCalculos {
  border: 1px #ddd solid;
  min-width: 800px;
  border-spacing: 0px;
  border-collapse: collapse;
  margin: auto;
}

.listaCalculos  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: center;
  vertical-align: top;
  transition: all 0.2s ease-in-out;
  height: 65px;
}

.listaCalculos  th {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: center;
  font-size:14px;
  transition: all 0.2s ease-in-out;
  background-image: linear-gradient(#FFF, #EEE);
}

.listaCalculos tr {
  transition: all 0.2s ease-in-out;
}

.listaCalculos tr:hover {
      background-color: hsl(213, 24%, 93%);
      font-weight: bold;
    }

.listaCalculos input {
  border: 1px #DDD solid;
  padding: 3px;
  border-radius: 4px;
}


.listaCalculos2 {
  border: 1px #ddd solid;
  min-width: 800px;
  border-spacing: 0px;
  border-collapse: collapse;
  margin: auto;
}

.listaCalculos2  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: center;
  vertical-align: top;
  transition: all 0.2s ease-in-out;
  height: 65px;
}

.listaCalculos2  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: center;
  vertical-align: top;
  transition: all 0.2s ease-in-out;
  height: 35px;
}


.botao_add {
  border: 1px #ddd solid;
  background-color: #0D47A1;
  color: white;
  border-radius: 6px;
  font-weight: 500;
}

.botao_del {
  color: #F44336;
  font-weight: 700;
  cursor: pointer;
  margin: 2px;
}

.botao_somar {
  color: #26A69A;
  font-weight: 700;
  cursor: pointer;
  margin: 2px;
}

.botao_diminuir {
  color: #F9A825;
  font-weight: 700;
  cursor: pointer;
  margin: 2px;
}

.campo_input {
  border: 1px #DDD solid;
  padding: 3px;
  border-radius: 4px;
  background-color: #fff !important;
  color: #000 !important;
}

.clicavel {
  cursor: pointer;
}

.pequena_engrenagem_vermelho {
  cursor: pointer;
  color: red;
  font-size: 10px;
}

.pequena_engrenagem_verde {
  cursor: pointer;
  color: green;
  font-size: 10px;
}
.pequena_engrenagem {
  cursor: pointer;
  /* color: #ccc; */
  font-size: 10px;
}
.coluna_resultado {
  min-width:130px;
}

.letra_menor {
  font-size: 12px;
}



.coluna_fechada {
    padding: 0px !important;
    width: 0px !important;
    border: 0px solid transparent !important;
    color: transparent !important;
    min-height: 40px;
    /* text-overflow: ellipsis !important; */

    -webkit-transition: width 0.2s ease-in-out;
    -moz-transition: width 0.2s ease-in-out;
    -o-transition: width 0.2s ease-in-out;
    transition: width 0.2s ease-in-out;
}
.coluna_aberta {
    -webkit-transition: width 0.2s ease-in-out;
    -moz-transition: width 0.2s ease-in-out;
    -o-transition: width 0.2s ease-in-out;
    transition: width 0.2s ease-in-out;


    /* text-overflow: ellipsis !important; */
    width:120px !important;
    padding: 3px !important;
    /* border: 1px solid red; */
    min-height: 40px;
    line-height: 18px;
    margin-top: 6px;
}

.div_anim {
  width: 100%;
  max-height: 20px;
  /* background-color: aquamarine; */
}

.engrenagem_transparente {
  color: transparent !important; 
}

.tr_mais_fino {
  text-align: right !important;
  max-height: 22px !important; 
  height: 22px !important;
}

.tr_mais_fino_valor {
  text-align: center !important;
  max-height: 22px !important; 
  height: 22px !important;
}

.erro_input {
  border: 1px solid red !important;
}

.exclamacao {
  margin-top:5px;
  color: #e65c00; 
  font-size: 12px;
  cursor: pointer;
}

.exclamacao2 {
  /* margin-top:5px; */
  padding: 2px;
  color: #333; 
  font-size: 12px;
  cursor: pointer;
  border: 1px solid rgb(175, 228, 175);
  background-color: rgb(175, 228, 175);
  border-radius: 3px;
  /* width: 150px; */
}

.microTabelaDia {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
}

.microTabelaDia td {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
  text-align: center;
  font-size: 12px;
  height: 0px;
}

.tooltip {
  position: relative;
  display: inline-block;
}

.tooltip .tooltiptext {
  visibility: hidden;
  width: 120px;
  background-color: black;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  padding: 5px 0;

  /* Position the tooltip */
  position: absolute;
  z-index: 1;
}

.tooltip:hover .tooltiptext {
  visibility: visible;
}

.tabelinha {
    margin-top: 12px;
    border: none;

}

.tabelinha td {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
  text-align: left;
  font-size: 12px;
  height: 0px;
  min-width: 80px;
}

.tabelinha tr {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
  text-align: left;
  font-size: 12px;
  height: 0px;

}

.tabelinha2 {
    margin-top: 12px;
    border: none;

}

.tabelinha2 td {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
  text-align: left;
  font-size: 9px;
  height: 0px;
  min-width: 80px;
}

.tabelinha2 tr {
  padding: 0px !important;
  margin: 0px !important;
  border: 0px solid #fff !important;
  text-align: left;
  font-size: 9px;
  height: 0px;

}

.tituloItens {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  text-align: center;
}

.tabelinha1 {
    border: none;
    width:100% !important;
}



.fundoAtivo {
    background-color: #fffdb8 !important;
}

.select1 {
  border: 1px solid #DDD;
  border-radius: 4px;
  padding: 3px;
}

input[type="checkbox"] {
  accent-color: #2d2d2d;
}

input[type="radio"] {
  accent-color: #2d2d2d;
}

</style>