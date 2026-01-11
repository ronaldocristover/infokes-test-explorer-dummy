import { defineStore } from 'pinia'
import { ref } from 'vue'
import { FolderService } from '../services/folderService'
import type { Folder } from '@repo/types' // Import for internal usage in store

export type { Folder, File } from '@repo/types' // Re-export for components

export const useFolderStore = defineStore('folder', () => {
    const folders = ref<Folder[]>([])
    const selectedFolderDetails = ref<Folder | null>(null)
    const loading = ref(false)
    const loadingDetails = ref(false)
    const error = ref<string | null>(null)

    const expandedFolderIds = ref<Set<number>>(new Set())

    async function fetchFolders() {
        loading.value = true
        error.value = null
        try {
            folders.value = await FolderService.getAll()
        } catch (e: any) {
            error.value = e.message
        } finally {
            loading.value = false
        }
    }

    async function fetchFolderById(id: number) {
        loadingDetails.value = true
        error.value = null
        try {
            selectedFolderDetails.value = await FolderService.getById(id)
        } catch (e: any) {
            error.value = e.message
        } finally {
            loadingDetails.value = false
        }
    }

    function toggleExpand(id: number) {
        const newSet = new Set(expandedFolderIds.value)
        if (newSet.has(id)) {
            newSet.delete(id)
        } else {
            newSet.add(id)
        }
        expandedFolderIds.value = newSet
    }

    function expandPathTo(folderId: number) {
        // Create new Set from existing to trigger reactivity reliably
        const newSet = new Set(expandedFolderIds.value);

        let currentId: number | null | undefined = folderId;
        while (currentId) {
            newSet.add(currentId);
            const folder = folders.value.find(f => f.id === currentId);
            currentId = folder?.parentId;
        }

        expandedFolderIds.value = newSet;
    }

    return {
        folders,
        selectedFolderDetails,
        loading,
        loadingDetails,
        error,
        expandedFolderIds,
        fetchFolders,
        fetchFolderById,
        toggleExpand,
        expandPathTo
    }
})
