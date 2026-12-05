// Vue 3 enhancement for the footer year.
const footerApp = document.getElementById("vue-footer");
if (footerApp && window.Vue) {
  Vue.createApp({
    data() { return { currentYear: new Date().getFullYear() }; }
  }).mount("#vue-footer");
}
