<script lang="ts" generics="Option extends string">
  interface Props {
    name: string;
    options: ReadonlyArray<Option>;
    value: Option;
  }

  let { name, options, value = $bindable() }: Props = $props();
</script>

<div class="choice" role="radiogroup" aria-label={name} dir="ltr">
  <code>{name}</code>
  {#each options as option (option)}
    <button
      type="button"
      role="radio"
      aria-checked={option === value}
      onclick={() => (value = option)}>
      {option}
    </button>
  {/each}
</div>
