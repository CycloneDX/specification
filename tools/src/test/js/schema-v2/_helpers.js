
import {glob, stat} from 'node:fs/promises'
import {resolve} from 'node:path'

/**
 *
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
export function alphaSort(a, b) { return a.localeCompare(b) }

/**
 * Keep the directory out of the glob pattern so Windows paths are handled literally.
 * Throw if a required group has no files.
 *
 * @param {string} directory
 * @param {string} pattern
 * @returns {Promise<string[]>} Absolute paths to the matching files.
 */
export async function globFiles(directory, pattern) {
    const files = []
    for await (const match of glob(pattern, {cwd: directory})) {
        const file = resolve(directory, match)
        if ((await stat(file)).isFile()) {
            files.push(file)
        }
    }
    if (!files.length) {
        throw new Error(`No files matching ${pattern} in ${directory}`)
    }
    return files
}
