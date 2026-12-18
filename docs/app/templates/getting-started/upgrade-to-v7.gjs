import MarkdownToHtml from 'ember-cli-showdown/components/markdown-to-html';

<template>
  <div class="markdown-document">
    <MarkdownToHtml
      @markdown={{@model}}
      @tables={{true}}
      @ghCompatibleHeaderId={{true}}
    />
  </div>
</template>
