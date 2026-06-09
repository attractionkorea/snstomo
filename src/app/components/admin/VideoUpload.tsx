import { useState, useEffect } from "react";
import { Upload, Video, Trash2, Check, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

export default function VideoUpload() {
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

  useEffect(() => {
    fetchCurrentVideo();
  }, []);

  const fetchCurrentVideo = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${serverUrl}/video/current`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      const data = await response.json();
      
      if (data.success && data.video) {
        setCurrentVideo(data.video);
      }
    } catch (error) {
      console.error('영상 정보 조회 실패:', error);
      toast.error('영상 정보를 불러오는데 실패했습니다');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (!file) return;

    // 파일 타입 체크
    const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('MP4, WebM, MOV 파일만 업로드 가능합니다');
      return;
    }

    // 파일 크기 체크 (500MB)
    const maxSize = 500 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error('파일 크기는 500MB 이하여야 합니다');
      return;
    }

    setSelectedFile(file);
    
    // 미리보기 URL 생성
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error('파일을 선택해주세요');
      return;
    }

    try {
      setUploading(true);
      
      const formData = new FormData();
      formData.append('video', selectedFile);

      const response = await fetch(`${serverUrl}/video/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '업로드 실패');
      }

      toast.success('영상이 성공적으로 업로드되었습니다! 🎉');
      
      // 상태 초기화
      setSelectedFile(null);
      setPreviewUrl('');
      
      // 현재 영상 정보 다시 조회
      await fetchCurrentVideo();
      
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || '업로드에 실패했습니다');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!currentVideo?.fileName) return;

    if (!confirm('정말로 이 영상을 삭제하시겠습니까?')) return;

    try {
      const response = await fetch(`${serverUrl}/video/${currentVideo.fileName}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '삭제 실패');
      }

      toast.success('영상이 삭제되었습니다');
      setCurrentVideo(null);
      
    } catch (error: any) {
      console.error('Delete error:', error);
      toast.error(error.message || '삭제에 실패했습니다');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 헤더 */}
      <div>
        <h2 className="text-2xl mb-2 text-gray-900">マーケティング動画管理</h2>
        <p className="text-gray-600">
          トップページに表示される動画をアップロード・管理できます
        </p>
      </div>

      {/* 현재 영상 */}
      {currentVideo && (
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="mb-1 text-gray-900">現在の動画</h3>
              <p className="text-sm text-gray-600">
                {currentVideo.originalName}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                サイズ: {formatFileSize(currentVideo.size)} • 
                アップロード: {new Date(currentVideo.uploadedAt).toLocaleString('ja-JP')}
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              削除
            </Button>
          </div>

          {/* 영상 미리보기 */}
          <div className="bg-gray-100 rounded-lg overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <video
                className="absolute top-0 left-0 w-full h-full object-cover"
                controls
                src={currentVideo.url}
              >
                お使いのブラウザは動画タグをサポートしていません。
              </video>
            </div>
          </div>
        </Card>
      )}

      {/* 새 영상 업로드 */}
      <Card className="p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Upload className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="mb-1 text-gray-900">新しい動画をアップロード</h3>
            <p className="text-sm text-gray-600">
              MP4, WebM, MOV形式 • 最大500MB
            </p>
          </div>
        </div>

        {/* 파일 선택 */}
        <div className="space-y-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
            <input
              type="file"
              id="video-upload"
              className="hidden"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleFileSelect}
              disabled={uploading}
            />
            <label
              htmlFor="video-upload"
              className="cursor-pointer flex flex-col items-center gap-3"
            >
              <div className="p-4 bg-gray-100 rounded-full">
                <Video className="w-8 h-8 text-gray-600" />
              </div>
              <div>
                <p className="mb-1 text-gray-900">
                  クリックして動画を選択
                </p>
                <p className="text-sm text-gray-500">
                  または、ドラッグ＆ドロップ
                </p>
              </div>
            </label>
          </div>

          {/* 선택된 파일 정보 */}
          {selectedFile && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Video className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm mb-1 text-gray-900 truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>

              {/* 미리보기 */}
              {previewUrl && (
                <div className="mt-4 bg-gray-900 rounded-lg overflow-hidden">
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <video
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      controls
                      src={previewUrl}
                    >
                      お使いのブラウザは動画タグをサポートしていません。
                    </video>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 업로드 버튼 */}
          <div className="flex items-center gap-4">
            <Button
              onClick={handleUpload}
              disabled={!selectedFile || uploading}
              className="flex-1"
              size="lg"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  アップロード中...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5 mr-2" />
                  アップロード
                </>
              )}
            </Button>
            
            {selectedFile && !uploading && (
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl('');
                }}
              >
                キャンセル
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* 안내 메시지 */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-gray-700 space-y-2">
            <p>
              <strong>ご注意:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>アップロードした動画は、トップページのVideoAndBlogPreviewSectionに自動的に表示されます</li>
              <li>動画は公開設定で保存されるため、URLを知っている人は誰でもアクセスできます</li>
              <li>古い動画を削除すると、トップページにデフォルトメッセージが表示されます</li>
              <li>推奨フォーマット: MP4 (H.264コーデック)</li>
              <li>推奨解像度: 1920x1080 (16:9)</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
