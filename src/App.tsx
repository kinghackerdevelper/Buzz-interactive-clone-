import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { CustomScroller } from './components/CustomScroller';
import { Navbar } from './components/Navbar';
import { ContactFooter } from './components/ContactFooter';
import { ChatWidget } from './components/ChatWidget';
import { InfoModal, type ActiveInfoModal } from './components/InfoModal';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { WorkPage } from './components/WorkPage';
import { ServicesPage } from './components/ServicesPage';
import { SingleServicePage } from './components/SingleServicePage';
import { BlogPage } from './components/BlogPage';
import { BlogDetailPage } from './components/BlogDetailPage';
import { ContactPage } from './components/ContactPage';
import { NotFoundPage } from './components/NotFoundPage';
import type { InterestOption } from './utils/agencyData';
import {
  APP_ROUTES,
  findBlogPostById,
  findServiceById,
  getDocumentTitle,
  isContactRoute,
  resolveLegacyPageToPath,
} from './utils/routes';

interface ServiceDetailRouteProps {
  onSelectInterest: (interest: InterestOption) => void;
  onStartProject: () => void;
  onSelectService: (serviceId: string) => void;
}

function ServiceDetailRoute({
  onSelectInterest,
  onStartProject,
  onSelectService,
}: ServiceDetailRouteProps) {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const matchedService = findServiceById(serviceId);

  if (!matchedService) {
    return (
      <NotFoundPage
        title="That service page could not be found."
        description="Browse our full suite of design, engineering, and growth capabilities."
        backTo={APP_ROUTES.services}
        backLabel="Explore All Services"
      />
    );
  }

  return (
    <SingleServicePage
      serviceId={matchedService.id}
      onBackToServices={() => navigate(APP_ROUTES.services)}
      onStartProject={onStartProject}
      onSelectInterest={onSelectInterest}
      onSelectService={onSelectService}
    />
  );
}

interface BlogDetailRouteProps {
  onStartProject: (prefillEmail?: string) => void;
  onSelectPost: (postId: string) => void;
}

function BlogDetailRoute({ onStartProject, onSelectPost }: BlogDetailRouteProps) {
  const { blogId } = useParams<{ blogId: string }>();
  const navigate = useNavigate();
  const matchedPost = findBlogPostById(blogId);

  if (!matchedPost) {
    return (
      <NotFoundPage
        title="That article could not be found."
        description="Return to our editorial hub to browse all engineering, product, and growth guides."
        backTo={APP_ROUTES.blog}
        backLabel="Back to Blog"
      />
    );
  }

  return (
    <BlogDetailPage
      blogId={matchedPost.id}
      onNavigateHome={() => navigate(APP_ROUTES.home)}
      onBackToBlog={() => navigate(APP_ROUTES.blog)}
      onSelectPost={onSelectPost}
      onStartProject={onStartProject}
    />
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState<InterestOption[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveInfoModal>(null);

  useEffect(() => {
    document.title = getDocumentTitle(location.pathname);

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [location.pathname, location.hash]);

  const handleSelectInterest = (interest: InterestOption) => {
    setSelectedInterests((prev) => (prev.includes(interest) ? prev : [...prev, interest]));
  };

  const handleSelectInterests = (interests: InterestOption[]) => {
    setSelectedInterests((prev) => Array.from(new Set([...prev, ...interests])));
  };

  const handleNavigate = (pageOrPath: string) => {
    navigate(resolveLegacyPageToPath(pageOrPath));
  };

  const handleSelectService = (serviceId: string) => {
    navigate(APP_ROUTES.serviceDetail(serviceId));
  };

  const handleSelectBlog = (blogId: string) => {
    navigate(APP_ROUTES.blogDetail(blogId));
  };

  const handleStartProject = (prefillEmail?: string) => {
    navigate(APP_ROUTES.contact, {
      state: prefillEmail ? { prefillEmail } : undefined,
    });
  };

  const hideFooterForm = isContactRoute(location.pathname);

  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <CustomCursor />
      <CustomScroller />
      <Navbar
        onSelectInterest={handleSelectInterest}
        onNavigate={handleNavigate}
        onSelectService={handleSelectService}
      />

      <main>
        <Routes>
          <Route
            path={APP_ROUTES.home}
            element={
              <HomePage
                onSelectInterest={handleSelectInterest}
                onNavigate={handleNavigate}
              />
            }
          />
          <Route
            path={APP_ROUTES.about}
            element={<AboutPage onStartProject={() => handleStartProject()} />}
          />
          <Route path="/about" element={<Navigate to={APP_ROUTES.about} replace />} />
          <Route
            path={APP_ROUTES.work}
            element={<WorkPage onStartProject={() => handleStartProject()} />}
          />
          <Route path="/work" element={<Navigate to={APP_ROUTES.work} replace />} />
          <Route
            path={APP_ROUTES.services}
            element={
              <ServicesPage
                onSelectInterest={handleSelectInterest}
                onStartProject={() => handleStartProject()}
                onSelectService={handleSelectService}
              />
            }
          />
          <Route
            path="/services/:serviceId"
            element={
              <ServiceDetailRoute
                onSelectInterest={handleSelectInterest}
                onStartProject={() => handleStartProject()}
                onSelectService={handleSelectService}
              />
            }
          />
          <Route
            path={APP_ROUTES.blog}
            element={
              <BlogPage
                onStartProject={() => handleStartProject()}
                onSelectPost={handleSelectBlog}
              />
            }
          />
          <Route
            path="/blog/:blogId"
            element={
              <BlogDetailRoute
                onStartProject={handleStartProject}
                onSelectPost={handleSelectBlog}
              />
            }
          />
          <Route
            path={APP_ROUTES.contact}
            element={
              <ContactPage
                selectedInterests={selectedInterests}
                onChangeInterests={setSelectedInterests}
                onOpenLegalModal={(type) => setActiveModal(type)}
              />
            }
          />
          <Route path="/contact" element={<Navigate to={APP_ROUTES.contact} replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!hideFooterForm && (
        <ContactFooter
          selectedInterests={selectedInterests}
          onChangeInterests={setSelectedInterests}
          onOpenLegalModal={(type) => setActiveModal(type)}
        />
      )}

      <ChatWidget
        onSelectInterests={handleSelectInterests}
        onOpenCareers={() => setActiveModal('careers')}
        onNavigateContact={() => handleStartProject()}
      />

      <InfoModal
        modalType={activeModal}
        onClose={() => setActiveModal(null)}
        onStartProject={() => handleStartProject()}
      />
    </div>
  );
}
