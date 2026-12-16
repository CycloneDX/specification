
import {glob} from 'glob'

/**
 *
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
export function alphaSort(a, b) { return a.localeCompare(b) }

/**
 * @param {string} directory
 * @param {string} pattern
 * @returns {Promise<string[]>} Absolute paths to the matching files.
 */
export async function requiredFiles(directory, pattern) {
    const files = await glob(pattern, {cwd: directory, absolute: true, nodir: true})
    if (!files.length) {
        throw new Error(`No files matching ${pattern} in ${directory}`)
    }
    return files.sort(alphaSort)
}
