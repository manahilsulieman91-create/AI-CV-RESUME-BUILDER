import { forwardRef } from 'react';
import { Profile, TemplateId } from '../types';
import ClassicTemplate from './templates/ClassicTemplate';
import SharpTemplate from './templates/SharpTemplate';
import CompactTemplate from './templates/CompactTemplate';

interface Props {
  profile: Profile;
  templateId: TemplateId;
}

const ResumePreview = forwardRef<HTMLDivElement, Props>(({ profile, templateId }, ref) => {
  return (
    <div ref={ref} className="shadow-lift rounded-sm overflow-hidden">
      {templateId === 'classic' && <ClassicTemplate profile={profile} />}
      {templateId === 'sharp' && <SharpTemplate profile={profile} />}
      {templateId === 'compact' && <CompactTemplate profile={profile} />}
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';
export default ResumePreview;
