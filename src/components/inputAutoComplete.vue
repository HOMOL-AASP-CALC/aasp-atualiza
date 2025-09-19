<template>
  <div class="autocomplete">
    <input
      type="text"
      @input="onChange"
      xxblur="verificaSearch()"
      v-model="search"
      autocomplete="off"
      @keydown.down="onArrowDown"
      @keydown.up="onArrowUp"
      @keydown.enter="onEnter"
      @keydown.tab="onEnter"
      :class="classe_input()"
    />
    <ul id="autocomplete-results" v-show="isOpen && (results.length>0)" class="autocomplete-results" >
      <!-- <li class="loading"  v-if="isLoading"  >Carregando </li> -->
      <li
        v-for="(result, i) in results"
        :key="i"
        @click="setResult(result)"
        class="autocomplete-result"
        :class="{ 'is-active': i === arrowCounter }"
      >
        {{ result }}
      </li>
    </ul>
    <!-- {{  valorInicial }} -->
  </div>
</template>

<script>
  export default {
    props: {
      strEmail:{
        type: String,
        required: true,
        default: ''
      },
      items: {
        type: Array,
        required: false,
        default: () => [],
      },
      isAsync: {
        type: Boolean,
        required: false,
        default: false,
      },
      valorInicial: {
        type: String,
        required: false,
        default: ''
      },
      name: {
        type: String,
        required: false,
      }
    },
    emits: ['update:strEmail'],
    data() {
      return {
        isOpen: false,
        results: [],
        search: this.valorInicial.str,
        isLoading: false,
        arrowCounter: -1,
        erro: false
      };
    },
    watch: {
      items: function (value, oldValue) {
        if (value.length !== oldValue.length) {
          this.results = value;
          this.isLoading = false;
        }
      },
    },
    mounted() {
      document.addEventListener('click', this.handleClickOutside)
    },
    destroyed() {
      document.removeEventListener('click', this.handleClickOutside)
    },
    methods: {
      setResult(result) {
        this.search = result;
        this.isOpen = false;
        // this.$emit('input', this.search);
        // console.log('emitindo 84', this.search)
        this.$emit('update:strEmail', this.search)
        this.verificaSearch()
      },
      filterResults() {
        if (this.search == '') {
          this.results = this.items
          return ; 
        }
        
        var temp = this.items.filter((item) => {
          return item.toLowerCase().indexOf(this.search.toLowerCase()) > -1;
        });
        this.results =  JSON.parse(JSON.stringify(temp)) 
        // console.log('this.results', this.results)
      },
      onChange() {
        // console.log('update:strEmail', this.search)
        // this.$emit('input', this.search);
        this.$emit('update:strEmail', this.search)

        if (this.isAsync) {
          this.isLoading = true;
        } else {
          this.filterResults();
          this.isOpen = true;
        }
      },
      handleClickOutside(event) {
        if (!this.$el.contains(event.target)) {
          this.isOpen = false;
          this.arrowCounter = -1;
        }
      },
      onArrowDown() {
        if (this.arrowCounter < this.results.length) {
          this.arrowCounter = this.arrowCounter + 1;
        }
      },
      onArrowUp() {
        if (this.arrowCounter > 0) {
          this.arrowCounter = this.arrowCounter - 1;
        }
      },
      onEnter() {
        console.log('.arrowCounter', this.arrowCounter, this.results.length)
        var n = this.arrowCounter
        if (n<0 && this.results.length>0) n=0 
        this.search = this.results[n].str;
        this.isOpen = false;
        this.arrowCounter = -1;
      },
      limparInput () {
        this.search = ''
      },
      resultadoCorreto () {
        return !this.erro 
      },
      verificaSearch () {
        // console.log('verificaSearch', this.search)
        this.erro = !(this.validateEmail(this.search)) 
        // this.erro = false
      },
      classe_input () {
        if (this.erro) {
          return "autocomplete-input erro"
        }

        return "autocomplete-input"
      },
      validateEmail (email)  {
        var r = email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/ ) 
        // console.log('r',r)
        return ((r != null) || (email == ''));
      }
    }
  };
</script>

<style>
  .autocomplete {
    position: relative;
  }

  .autocomplete-results {
    max-height: 206px;
    height: min-content;
    overflow-y: auto;
    border: 1px solid grey;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    top: 100%;
    background: #fff;
    z-index: 99;
    padding: 0px;
  }

  .autocomplete-result {
    list-style: none;
    text-align: left;
    padding: 4px 2px;
    cursor: pointer;
  }

  .autocomplete-result.is-active,
  .autocomplete-result:hover {
    background-color: #BBDEFB;
    color: #000;
  }

  .autocomplete-input {
    width: 90% !important;
    border: 1px #DDD solid;
    padding: 5px;
    border-radius: 5px;
  }

  .erro {
    border: 1px solid red;
  }


</style>