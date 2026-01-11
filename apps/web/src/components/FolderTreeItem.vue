<template>
  <div>
    <button
      @click="toggleExpand"
      class="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
      :class="{ 'bg-blue-50 text-blue-700': isSelected }"
      :style="{ paddingLeft: `${depth * 12 + 12}px` }"
    >
      <!-- Expand/Collapse Icon -->
      <span v-if="hasChildren" class="text-xs w-4 flex-shrink-0">
        {{ isExpanded ? '▼' : '▶' }}
      </span>
      <span v-else class="w-4 flex-shrink-0"></span>
      
      <!-- Folder Icon -->
      <span class="text-lg flex-shrink-0">📁</span>
      
      <!-- Folder Name -->
      <span class="text-sm font-medium truncate flex-1">{{ folder.name }}</span>
    </button>
    
    <!-- Children (recursively rendered) -->
    <div v-if="isExpanded && hasChildren" class="mt-1">
      <FolderTreeItem
        v-for="child in folder.children"
        :key="child.id"
        :folder="child"
        :depth="depth + 1"
        :selected-folder-id="selectedFolderId"
        :expanded-folder-ids="expandedFolderIds"
        @select-folder="$emit('select-folder', $event)"
        @toggle-expand="$emit('toggle-expand', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Folder } from '../stores/folderStore';

interface Props {
  folder: Folder;
  depth?: number;
  selectedFolderId?: number | null;
  expandedFolderIds: Set<number>;
}

const props = withDefaults(defineProps<Props>(), {
  depth: 0,
  selectedFolderId: null,
});

const emit = defineEmits<{
  'select-folder': [folder: Folder];
  'toggle-expand': [folderId: number];
}>();

const hasChildren = computed(() => {
  return props.folder.children && props.folder.children.length > 0;
});

const isExpanded = computed(() => {
  return props.expandedFolderIds.has(props.folder.id);
});

const isSelected = computed(() => {
  return props.selectedFolderId === props.folder.id;
});

function toggleExpand() {
  emit('select-folder', props.folder);
  if (hasChildren.value) {
    emit('toggle-expand', props.folder.id);
  }
}
</script>
