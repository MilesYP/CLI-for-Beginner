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

export function spaceBlocks(rows) {
  const groups = new Map();
  for (const row of rows) {
    const id = row.parentSpace ?? row.w.id;
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(row);
  }
  return [...groups.values()];
}

// null is one Space row group, including any worktrees. Keep their native sort.
// Folders saved before positions were added keep their original order at the end.
export function folderOrder(folders, spaceCount) {
  const result = Array(spaceCount).fill(null);
  const position = (folder) => folder.position ?? Infinity;
  let previous = -1;
  for (const folder of [...folders].sort((a, b) => position(a) - position(b))) {
    previous = Math.max(previous + 1, Math.min(position(folder), result.length));
    result.splice(previous, 0, folder.id);
  }
  return result;
}

export function moveFolder(state, id, spaceCount, direction) {
  const folder = state.folders.find((entry) => entry.id === id);
  if (!folder) return state;
  const order = folderOrder(state.folders.filter((entry) => entry.parent === folder.parent), spaceCount);
  const from = order.indexOf(id);
  const to = from + direction;
  if (to < 0 || to >= order.length) return state;
  [order[from], order[to]] = [order[to], order[from]];
  const positions = new Map(order.map((entry, index) => [entry, index]));
  return {
    ...state,
    folders: state.folders.map((entry) =>
      positions.has(entry.id) ? { ...entry, position: positions.get(entry.id) } : entry),
  };
}
