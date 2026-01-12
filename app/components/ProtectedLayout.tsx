import Header from './Header';
import Footer from './Footer';

type ProtectedLayoutProps = {
  children: React.ReactNode;
  headerTitle?: string;
  headerButtonText?: string;
  onHeaderButtonClick?: () => void;
  showAsModal?: boolean;
};

export default function ProtectedLayout({ 
  children, 
  headerTitle,
  headerButtonText,
  onHeaderButtonClick,
  showAsModal = false
}: ProtectedLayoutProps) {
  return (
    <div className="min-h-screen bg-black flex justify-center">
      <div className="w-full max-w-[1440px] flex flex-col">
        <Header 
          title={headerTitle}
          buttonText={headerButtonText}
          onButtonClick={onHeaderButtonClick}
        />
        <main className="flex-1 flex items-center justify-center p-4">
          {showAsModal ? (
            <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
              {children}
            </div>
          ) : (
            <div className="w-full max-w-md">
              {children}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}