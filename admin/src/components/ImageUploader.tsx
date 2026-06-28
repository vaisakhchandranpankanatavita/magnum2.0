import { useState, useRef } from 'react'
import clsx from 'clsx'
import { API_URL } from '@/hooks/useProducts'

interface SignResponse {
  timestamp: number
  signature: string
  api_key: string
  cloud_name: string
  folder: string
}

interface ImageUploaderProps {
  images: string[]
  onChange: (images: string[]) => void
  className?: string
}

export default function ImageUploader({ images, onChange, className }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const upload = async (files: FileList) => {
    setUploading(true)
    try {
      const signRes = await fetch(`${API_URL}/cloudinary/sign`, { method: 'POST' })
      if (!signRes.ok) throw new Error('Failed to get upload signature')
      const { timestamp, signature, api_key, cloud_name, folder } =
        await signRes.json() as SignResponse

      const urls: string[] = []
      for (const file of Array.from(files)) {
        const fd = new FormData()
        fd.append('file', file)
        fd.append('api_key', api_key)
        fd.append('timestamp', String(timestamp))
        fd.append('signature', signature)
        fd.append('folder', folder)
        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, {
          method: 'POST',
          body: fd,
        })
        if (!res.ok) throw new Error('Upload failed')
        const data = await res.json() as { secure_url: string }
        urls.push(data.secure_url)
      }
      onChange([...images, ...urls])
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const remove = (index: number) => {
    onChange(images.filter((_, i) => i !== index))
  }

  return (
    <div className={clsx('space-y-3', className)}>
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
