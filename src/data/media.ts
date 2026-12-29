const files = import.meta.glob<string>('../assets/projects/*/*.{png,jpg,jpeg,webp,mp4,webm}', {
  eager: true, query: '?url', import: 'default',
})

export interface Media { src: string; caption: string; video: boolean }

/** Screenshots and videos in src/assets/projects/<project id>/, in file-name order */
export const mediaFor = (project: string): Media[] =>
  Object.entries(files)
    .filter(([path]) => path.includes(`/projects/${project}/`))
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([path, src]) => {
      const words = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ')
      return { src, caption: words.charAt(0).toUpperCase() + words.slice(1), video: /\.(mp4|webm)$/i.test(path) }
    })
