export const FOLDER_STATE = "cfb-sidebar.space-folders";

export function readFolders(value) {
  return {
    folders: Array.isArray(value?.folders) ? value.folders : [],
    members: value?.members ?? {},
  };
}

export function updateFolder(state, { id, parent = null, name }) {
  const label = name.trim();
  if (!label) return null;
  const current = state.folders.find((folder) => folder.id === id);
  if (current) {
    return {
      ...state,
      folders: state.folders.map((folder) => folder.id === id ? { ...folder, name: label } : folder),
    };
  }
  if (parent !== null && !state.folders.some((folder) => folder.id === parent && folder.parent === null)) {
    return null;
  }
  return { ...state, folders: [...state.folders, { id, parent, name: label, folded: false }] };
}

export function emptyFolder(state, id, openIds) {
  return !state.folders.some((folder) => folder.parent === id) &&
    !openIds.some((space) => state.members[space] === id);
}

export function assignFolder(state, space, folder) {
  if (folder !== null && !state.folders.some((entry) => entry.id === folder)) return state;
  const members = { ...state.members };
  if (folder === null) delete members[space];
  else members[space] = folder;
  return { ...state, members };
}

// A linked worktree follows its main space while that space is open.
export function spaceFolderRows(rows, state) {
  const byFolder = new Map([[null, []], ...state.folders.map(({ id }) => [id, []])]);
  for (const row of rows) {
    const folder = state.members[row.parentSpace ?? row.w.id];
    (byFolder.get(folder) ?? byFolder.get(null)).push(row);
  }
  return byFolder;
}
