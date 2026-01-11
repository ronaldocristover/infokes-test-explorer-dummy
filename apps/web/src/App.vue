<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useFolderStore } from './stores/folderStore';
import Sidebar from './components/Sidebar.vue';
import type { Folder } from './stores/folderStore';

const store = useFolderStore();
const selectedFolder = ref<Folder | null>(null);

onMounted(() => {
  store.fetchFolders();
});

async function loadFolderDetails(folder: Folder) {
  selectedFolder.value = folder;
  await store.fetchFolderById(folder.id);
}

function onSidebarFolderSelect(folder: Folder) {
  loadFolderDetails(folder);
}

function onGridFolderSelect(folder: Folder) {
  // From grid, we want to ensure the sidebar path is expanded
  store.expandPathTo(folder.id);
  loadFolderDetails(folder);
}

const displayFolder = computed(() => {
  return store.selectedFolderDetails || selectedFolder.value;
});

function formatFileSize(bytes: string | number): string {
  const size = typeof bytes === 'string' ? Number(bytes) : bytes;
  const units = ['B', 'KB', 'MB', 'GB'];
  let unitIndex = 0;
  let fileSize = size;
  
  while (fileSize >= 1024 && unitIndex < units.length - 1) {
    fileSize /= 1024;
    unitIndex++;
  }
  
  return `${fileSize.toFixed(2)} ${units[unitIndex]}`;
}

function getFileIcon(mimeType: string): string {
  if (mimeType.startsWith('image/')) return '🖼️';
  if (mimeType.startsWith('video/')) return '🎥';
  if (mimeType.startsWith('audio/')) return '🎵';
  if (mimeType.includes('pdf')) return '📕';
  if (mimeType.includes('word')) return '📘';
  if (mimeType.includes('excel') || mimeType.includes('spreadsheet')) return '📊';
  if (mimeType.includes('zip') || mimeType.includes('compressed')) return '📦';
  return '📄';
}
</script>

<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar
      :folders="store.folders"
      :loading="store.loading"
      :error="store.error"
      :selected-folder-id="selectedFolder?.id"
      :expanded-folder-ids="store.expandedFolderIds"
      @select-folder="onSidebarFolderSelect"
      @toggle-expand="store.toggleExpand"
    />
    
    <!-- Main Content -->
    <main class="flex-1 overflow-y-auto">
      <div class="p-6">
        <div v-if="displayFolder">
          <h1 class="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
            <span class="text-4xl">📁</span>
            {{ displayFolder.name }}
          </h1>
          
          <!-- Loading state for folder details -->
          <div v-if="store.loadingDetails" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p class="mt-4 text-gray-600">Loading folder contents...</p>
          </div>
          
        <div v-else-if="store.error" class="text-center py-12 text-red-600">
            <p>Error loading folder contents: {{ store.error }}</p>
        </div>

          <div v-else>
            <!-- Subfolders Section -->
            <div v-if="displayFolder.children && displayFolder.children.length" class="mb-8">
              <h2 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <span>📂</span>
                Subfolders ({{ displayFolder.children.length }})
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <div
                  v-for="child in displayFolder.children"
                  :key="child.id"
                  class="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow border border-gray-200 cursor-pointer"
                  @click="onGridFolderSelect(child)"
                >
                  <div class="flex items-center gap-2">
                    <span class="text-2xl">📁</span>
                    <span class="font-medium text-gray-700 truncate">{{ child.name }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Files Section -->
            <div v-if="displayFolder.files && displayFolder.files.length" class="mb-8">
              <h2 class="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <span>📄</span>
                Files ({{ displayFolder.files.length }})
              </h2>
              <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Size
                      </th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    <tr
                      v-for="file in displayFolder.files"
                      :key="file.id"
                      class="hover:bg-gray-50 transition-colors"
                    >
                      <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center gap-2">
                          <span class="text-xl">{{ getFileIcon(file.mimeType) }}</span>
                          <span class="text-sm font-medium text-gray-900">{{ file.name }}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span class="text-sm text-gray-500">{{ file.mimeType }}</span>
                      </td>
                      <td class="px-6 py-4 whitespace-nowrap">
                        <span class="text-sm text-gray-500">{{ formatFileSize(file.size) }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <!-- Empty state -->
            <div v-if="(!displayFolder.children || !displayFolder.children.length) && (!displayFolder.files || !displayFolder.files.length)" class="text-gray-400 text-center py-12">
              <span class="text-5xl mb-4 block">📂</span>
              <p class="text-lg">This folder is empty</p>
              <p class="text-sm mt-2">No subfolders or files</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
