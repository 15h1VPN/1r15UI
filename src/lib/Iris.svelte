<script lang="ts">
  const id = $props.id();
  let { state = "on" }: { state?: "on" | "off" | "sync" } = $props();
  let open = $derived(state === "on");
</script>

<svg class="cx-eye" data-state={state} viewBox="0 0 500 320" aria-hidden="true">
  <defs>
    <pattern
      id={id + "-dots"}
      width="6"
      height="6"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(23)"
    >
      <circle cx="2" cy="2" r="1.35" fill="#190323" />
    </pattern>
    <path
      id={id + "-crest"}
      d="M22 56 107 92 83 32 191 100 160 6 241 81 263 18 273 106 357 29 330 96 465 16 402 111 491 76 420 166 432 211 362 186 320 226 342 265 275 231 246 312 195 237 130 271 154 212 64 232 87 177 6 120 77 134Z"
    />
    <g {id}>
      <use href={"#" + id + "-crest"} fill="var(--cx-pink)" /><use
        href={"#" + id + "-crest"}
        fill={"url(#" + id + "-dots)"}
      />
      <path
        fill="#ff96cb"
        d="M160 6 241 81 203 58 211 88ZM465 16 402 111 421 63 350 96ZM83 32 191 100 133 74 144 99Z"
      />
      <path
        fill="#080912"
        d="M37 78 196 119 141 66 242 132 311 79 296 114 453 53 375 139 460 114 333 204 378 235 285 211 247 289 194 216 110 247 148 193 35 140 116 156Z"
      />
      <path
        fill="currentColor"
        d="M97 112 239 148 393 93 340 153 395 143 301 201 253 226 237 263 210 216 137 174 174 172Z"
      />
      <g class={["lid", { closed: !open }]}>
        <path
          fill="#09091a"
          d="M128 128 213 155 182 158ZM290 147 368 115 320 154ZM163 177 218 182 202 196ZM285 183 354 160 305 198Z"
        />
        {#each [[176, 147, 6], [330, 138, 8], [201, 187, 4], [309, 185, 5], [249, 173, 43]] as lens}<circle
            cx={lens[0]}
            cy={lens[1]}
            r={lens[2]}
            fill="#09091a"
          /><circle
            cx={lens[0]}
            cy={lens[1]}
            r={lens[2] * 0.59}
            fill="var(--cx-optic)"
          />{/each}
        <circle
          cx="249"
          cy="173"
          r="34"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        /><circle cx="249" cy="173" r="12" fill="white" /><circle
          cx="261"
          cy="159"
          r="5"
          fill="white"
        />
      </g>
      <path
        fill="var(--cx-pink)"
        d="M4 72 51 98 18 91ZM89 181 34 242 62 185ZM423 187 489 155 450 189ZM288 247 310 308 311 277ZM213 268 202 298 224 279Z"
      />
    </g>
  </defs>
  <use href={"#" + id} />{#each [106, 151, 205] as y}<svg
      x="0"
      {y}
      width="500"
      height="8"
      viewBox={`0 ${y} 500 8`}
      class="shard"
      overflow="hidden"
    >
      <use href={"#" + id} />
    </svg>{/each}
</svg>
