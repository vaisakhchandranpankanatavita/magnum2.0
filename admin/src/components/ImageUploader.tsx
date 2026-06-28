import { useState, useRef } from 'react'
import clsx from 'clsx'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string

interface ImageUploaderProps {
  images: string[]
  onChange: (images: string[]) => void
}

export default function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const upload = async (files: FileList) => {
    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      alert('Cloudinary env vars not set (VITE_CLOUDINARY_CLOUD_NAME, VITE_CLOUDINARY_UPLOAD_PRESET)')
      return
    }
    setUploading(true)
    const urls: string[] = []
    for (const file of Array.from(files)) {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('upload_preset', UPLOAD_PRESET)
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: fd,
      })
      const data = await res.json() as { secure_url: string }
      urls.push(data.secure_url)
    }
    onChange([...images, ...urls])
    setUploading(false)
  }

  const remove = (index: number) => {
    onChange(images.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {images.map((url, i) => (
          <div key={i} className="relative group w-24 h-24">
            <img
              src={url}
              alt=""
              className="w-24 h-24 object-cover rounded-lg border border-border"
              loading="lazy"
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className={clsx(
            'w-24 h-24 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors text-xs gap-1',
            uploading && 'opacity-50 cursor-not-allowed'
          )}
        >
          {uploading ? (
            <span>Uploading…</span>
          ) : (
            <>
              <span className="text-2xl leading-none">+</span>
              <span>Add photo</span>
            </>
          )}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && upload(e.target.files)}
      />
    </div>
  )
}
