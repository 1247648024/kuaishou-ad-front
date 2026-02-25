<template>
  <div id="app">
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
body {
  /*background-color: rgb(250, 250, 250);*/
  margin: 0;
}

#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

::-webkit-scrollbar {
  width: 14px;
  height: 14px;
  background-color: transparent;
}

::-webkit-scrollbar-track {
  -webkit-border-radius: 14px;
  -moz-border-radius: 14px;
  border-radius: 14px;
  background-clip: padding-box;
  -webkit-background-clip: padding-box;
  -moz-background-clip: padding-box;
}

::-webkit-scrollbar-thumb {
  border: solid transparent;
  -webkit-border-radius: 14px;
  -moz-border-radius: 14px;
  border-radius: 14px;
  background-color: rgba(38,44,57,.4);
  background-clip: padding-box;
  -webkit-background-clip: padding-box;
  -moz-background-clip: padding-box;
}

::-webkit-scrollbar-thumb:window-inactive {
  background-color: rgba(38,44,57,.2);
}

::selection {
  background: rgba(41,106,204,.4);
  text-shadow: none;
}

::-moz-selection {
  background: rgba(41,106,204,.4);
  text-shadow: none;
}

</style>
