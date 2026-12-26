<script lang="ts">
  let { text, tone }: { text: string; tone: "error" | "info" } = $props();
</script>

<div
  data-cx="box"
  data-tone={tone}
  role={tone === "error" ? "alert" : "status"}
>
  {text}
</div>
