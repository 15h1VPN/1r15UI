<script lang="ts">
  import { PromoCode } from "../lib";
</script>

<PromoCode
  onapply={async (code) =>
    code.toUpperCase() === "IRIS" ? "Скидка 20%" : "Промокод не найден"}
/>
