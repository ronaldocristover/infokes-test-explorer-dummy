<template>
  <aside class="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto">
    <div class="p-4 border-b border-gray-200">
      <h2 class="text-lg font-semibold text-gray-800">Folders</h2>
    </div>
    
    <nav class="p-2">
      <div v-if="loading" class="p-4 text-sm text-gray-500">
        Loading folders...
      </div>
      
      <div v-else-if="error" class="p-4 text-sm text-red-500">
        {{ error }}
      </div>
      
      <div v-else>
        <FolderTreeItem
          v-for="folder in rootFolders"
          :key="folder.id"
          :folder="folder"
          :depth="0"
          :selected-folder-id="selectedFolderId"
          :expanded-folder-ids="expandedFolderIds"
          @select-folder="handleSelectFolder"
          @toggle-expand="handleToggleExpand"
        />
        
        <div v-if="rootFolders.length === 0" class="p-4 text-sm text-gray-400 text-center">
          No folders found
        </div>
      </div>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import FolderTreeItem from './FolderTreeItem.vue';
import type { Folder } from '../stores/folderStore';

interface Props {
  folders: Folder[];
  loading: boolean;
  error: string | null;
  selectedFolderId?: number | null;
  expandedFolderIds: Set<number>;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'select-folder': [folder: Folder];
  'toggle-expand': [folderId: number];
}>();

const rootFolders = computed(() => {
  return props.folders.filter(folder => !folder.parentId);
});



function handleSelectFolder(folder: Folder) {
  emit('select-folder', folder);
}

function handleToggleExpand(folderId: number) {
  emit('toggle-expand', folderId);
}
</script>
