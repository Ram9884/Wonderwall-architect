export const SITE_CONFIG = {
  brandName: 'Wonderwall Architects & Construction',
  tagline: 'Build Your Vision. We Build The Rest.',
  instagramHandle: 'wonderwall_architects',
  instagramUrl: 'https://instagram.com/wonderwall_architects',
  phoneFormatted: '+91 98765 43210',
  whatsappRawNumber: '919876543210',
};

interface WhatsAppGeneratorParams {
  intent: 'project_finder' | 'project_detail' | 'service' | 'site_visit' | 'general' | 'style' | 'contact_form';
  projectType?: string;
  style?: string;
  stage?: string;
  scope?: string;
  projectName?: string;
  location?: string;
  name?: string;
  message?: string;
}

export function generateWhatsAppLink(params: WhatsAppGeneratorParams): string {
  let message = '';

  switch (params.intent) {
    case 'project_finder':
      message = `Hi ${SITE_CONFIG.brandName}, I used the Project Discovery tool on your website.\n\n` +
        `• Building: ${params.projectType || 'Not specified'}\n` +
        `• Preferred Style: ${params.style || 'Not specified'}\n` +
        `• Current Stage: ${params.stage || 'Exploring'}\n` +
        `• Scope Needed: ${params.scope || 'Architecture + Construction'}\n\n` +
        `I would like to discuss my requirements and arrange an initial consultation.`;
      break;

    case 'project_detail':
      message = `Hi ${SITE_CONFIG.brandName}, I was reviewing "${params.projectName}" in your portfolio. I am planning a similar project and would like to discuss design and execution.`;
      break;

    case 'site_visit':
      message = `Hi ${SITE_CONFIG.brandName}, I have a plot ${params.location ? `located around ${params.location}` : ''} and would like to arrange a Site Visit and architectural consultation.`;
      break;

    case 'style':
      message = `Hi ${SITE_CONFIG.brandName}, I'm drawn to your ${params.style} architectural style work and would like to explore how we can apply this aesthetic to our project.`;
      break;

    case 'service':
      message = `Hi ${SITE_CONFIG.brandName}, I am looking for ${params.scope || 'comprehensive architectural'} services and would like to discuss my project brief.`;
      break;

    case 'contact_form':
      message = `Hi ${SITE_CONFIG.brandName},\n\nName: ${params.name || 'Not provided'}\nProject: ${params.projectType || 'General Enquiry'}\nLocation: ${params.location || 'Not provided'}\nScope: ${params.scope || 'Architecture + Construction'}\n\nDetails: ${params.message || 'I would like to start a project consultation.'}`;
      break;

    default:
      message = `Hi ${SITE_CONFIG.brandName}, I saw your work on your website and would like to speak with your architectural team about an upcoming project.`;
  }

  return `https://wa.me/${SITE_CONFIG.whatsappRawNumber}?text=${encodeURIComponent(message)}`;
}