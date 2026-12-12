<script lang="ts">
  // The UI talks to the pure core only through its public entry point.
  import { templates } from '../core';
</script>

<main>
  <h1>DigiAlbum</h1>
  <p>Turn a pile of photos into a single-file HTML album.</p>

  <h2>Available templates</h2>
  <ul>
    {#each templates as template (template.id)}
      <li>{template.name}</li>
    {/each}
  </ul>
</main>

<style>
  main {
    max-width: 640px;
    margin: 3rem auto;
    padding: 0 1rem;
    font-family: system-ui, sans-serif;
  }
</style>
