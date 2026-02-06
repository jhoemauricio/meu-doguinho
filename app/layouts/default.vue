<script setup lang="ts">
import Rodape from '~/components/footer/Rodape.vue';
import Cabecalho from '~/components/header/Cabecalho.vue';





</script>

 <template>
  <cabecalho />
    <main class="pt-20 pb-16 min-h-screen">
      <slot />
    </main>
  <rodape />
</template>


<style lang="scss" scoped>

</style>