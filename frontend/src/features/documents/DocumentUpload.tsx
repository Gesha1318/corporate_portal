import { useDropzone } from 'react-dropzone';
import { useUploadMutation } from '../api/documentsApi';

export default function DocumentUpload({ sectionId }: { sectionId: string }) {
  const [upload] = useUploadMutation();

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
    },
    onDrop: async (files) => {
      const formData = new FormData();
      formData.append('file', files[0]);
      formData.append('section', sectionId);
      await upload(formData);
    }
  });

  return (
    <div {...getRootProps()} className="border-2 p-4">
      <input {...getInputProps()} />
      <p>Перетащите файлы сюда или кликните для выбора</p>
    </div>
  );
}