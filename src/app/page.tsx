import SampleDataInfo from '@/app/_page/SampleDataInfo';
import Header from '@/app/_page/Header';
import FileUploadSection from '@/app/_page/FileUploadSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Header />
        <FileUploadSection />
        <SampleDataInfo />
      </div>
    </div>
  );
}
