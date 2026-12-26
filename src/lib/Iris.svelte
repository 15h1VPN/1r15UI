<script lang="ts">
  const id = $props.id();
  let { state = "on" }: { state?: "on" | "off" | "sync" } = $props();
  let open = $derived(state === "on");
</script>

<svg class="cx-eye" data-state={state} viewBox="0 0 500 360" aria-hidden="true">
  <defs>
    <g {id} fill="currentColor">
      <path
        d="M22 104L170 125L235 36L191 136L287 22L256 111L327 68L305 126L478 91L385 162L450 140L302 221L244 333L206 237L217 297L132 211L46 182L118 179Z"
      />
      <path
        d="M44 76L152 116L86 103ZM311 213L405 174L278 288ZM148 224L190 266L186 301ZM330 89L361 50L331 111ZM167 111L187 71L199 69Z"
      />
      <path
        fill="var(--cx-bg)"
        d="M76 128L184 151L256 128L310 147L420 115L296 201L246 288L193 209Z"
      />
      <path
        d="M108 143L234 172L204 187ZM285 168L382 135L297 185ZM218 215L245 259L275 209L245 232Z"
      />
      <g class={["lid", { closed: !open }]}>
        <path d="M144 166L224 133L269 132L352 160L272 210L230 215Z" /><circle
          cx="248"
          cy="171"
          r="39"
          fill="var(--cx-bg)"
        /><circle
          cx="248"
          cy="171"
          r="29"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-dasharray="3 3"
        /><path d="M255 146L259 169L241 196L238 173Z" /><circle
          cx="269"
          cy="159"
          r="6"
        />
      </g>
    </g>
  </defs>
  <g stroke="currentColor" fill="none" opacity=".38">
    <circle
      cx="249"
      cy="171"
      r="148"
      stroke-dasharray="1 6"
      stroke-width="5"
    /><path
      d="M16 52V32H36M464 32H484V52M16 287V307H36M464 307H484V287M0 171H74M412 171H500"
    />
  </g>
  {#each [[0, 94, 0], [94, 8, 15], [102, 49, 0], [151, 5, -11], [156, 47, 0], [203, 9, 13], [212, 43, 0], [255, 4, -17], [259, 100, 0]] as s, j}
    <svg
      x={s[2]}
      y={s[0]}
      width="500"
      height={s[1]}
      viewBox={"0 " + s[0] + " 500 " + s[1]}
      overflow="hidden"
      class={{ shard: j % 2 === 1 }}
    >
      <use href={"#" + id} x="-5" color="var(--cx-pink)" /><use
        href={"#" + id}
      />
    </svg>{/each}
</svg>
