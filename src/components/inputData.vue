<template>
  <div>
            <input
                    type="text"
                    autocomplete="off" 
                    :value="svalor"
                    :errado="errado" 
                    :disabled="disabled"
                    v-on:input="input_mask($event)"
                    @change='mudouInfo'
                    @focus="$event.target.select()" 
                    @focusin="entrando()"
                    maxlength="10" 
                    :class="classe()"
                    :name="name" 
                    >
  </div>
</template>

<script>

import { useEventStore } from '../store/EventStore'
import calcUtil from '../plugins/calcUtil' 

  export default {
    setup() {
      const eventStore = useEventStore() 
      return { eventStore }
    },
    props: {
      modelValue: {
        type: String
      },
      name: {
        type: String 
      },
      errado: {
        type: [String, Number, Boolean]  
      },
      disabled: {
        type: Boolean
      },
      backgroudCampo: {
        type: Boolean,
        default: false
      }
    },
    mixins: [ calcUtil], 
    data () {
      return {
        svalor: '' 
      }
    },
    mounted () {
      this.svalor =  this.modelValue 
    },
    methods: {
      mudouInfo (event) {
        // console.log('p: 50 - mudouInfo -  emit')
        // this.$emit('change', event)
      },
      entrando () {
        this.eventStore.enviaPosicao(this.name)
      },
      input_mask  (e) {
        var el = e.target;
        var value = el.value;

        value = filtro_mask(value)
        if (e.inputType != 'deleteContentBackward') {
            if ((value.length == 2)  || (value.length == 5))  {
                value += '/'
            }
            if ((value.length == 3)  || (value.length == 6))  {
                if (value[ value.length-1 ] != '/') {
                    value = value.substring(0, value.length-1) + '/' + value[ value.length-1 ] 
                }
            }
        }

        el.value = value;
        this.svalor =value

        // console.log('p: 71 - emit1')
        this.$emit('input',  value );
        
        function filtro_mask(v) {
            var r = "";
            if (v == '/') v = '' 
            for (var x=0; x<v.length; x++) {
                if ((v[x] >= "0") && (v[x] <= "9"))  { r = r + v[x];  }
                if  (v[x]=="/" && (x==2 || x==5)  ) {
                    r = r + v[x]; 
                }
            }
            return r;
        }
      },
      classe () {
          if (this.backgroudCampo) {
            if (this.errado=="1" ) {
                return "input_class1 fundoAtivo erro"
            } else { 
                return "input_class1 fundoAtivo"
            }
          }
          if (this.errado=="1" ) {
              return "input_class1 erro"
          } else {
              return "input_class1"
          } 
      }
    },
    watch: {
      modelValue (newValue, oldValue) {
        this.svalor = newValue
      }
    }
  } 
</script>

<style>
.input_class1 {
  text-align: right;
  width: 80px !important;

  border: 1px #DDD solid;
  padding: 3px;
  border-radius: 4px;
  background-color: #fff !important;
  color: #000 !important;
}

.erro {
    background-color: #FFEBEE !important;
    border: 1px red solid;
}

.fundoAtivo {
    background-color: #fffdb8 !important;
}

</style>