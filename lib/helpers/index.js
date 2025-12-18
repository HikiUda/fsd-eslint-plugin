function isPathRelative(path) {
    return path === '.' || path.startsWith('./') || path.startsWith('../');
}
function getNormalizedCurrentFilePath(currentFilePath) {
    const projectFrom = currentFilePath.split('src')[1];
    return projectFrom
        ?.split(/\\|\//)
        ?.filter((str) => Boolean(str))
        ?.join('/');
}

module.exports = {
    isPathRelative,
    getNormalizedCurrentFilePath,
};
