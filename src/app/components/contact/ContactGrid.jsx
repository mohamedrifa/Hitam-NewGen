import React from 'react';

const contacts = [
  {
    title: 'Email us',
    description: 'Email us for general queries, including marketing and partnership opportunities.',
    action: 'director@hitamgroups.com',
    link: 'mailto:director@hitamgroups.com',
    icon: '/icons/Icon_Email.png',
  },
  {
    title: 'Call us',
    description: 'Call us to speak to a member of our team. We are always happy to help.',
    action: '+91 73391 75496 / +91 89255 39337',
    link: 'tel:+917339175496',
    icon: '/icons/Icon_Call.png',
  },
  {
    title: 'Careers',
    description: 'Looking to work with us, intern, or join as a franchise partner?',
    action: 'careers@hitamgroups.com',
    link: 'mailto:careers@hitamgroups.com',
    icon: '/icons/Icon_Call.png',
  },
  {
    title: 'General Inquiries',
    description: 'For info about the Hitam ecosystem, platform partnerships, or leadership talks:',
    action: 'info@hitamgroups.com',
    link: 'mailto:info@hitamgroups.com',
    icon: '/icons/Icon_Email.png',
  },
  {
    title: 'Media & Press',
    description: 'Want to feature us in your article, podcast, or event?',
    action: 'media@hitamgroups.com',
    link: 'mailto:media@hitamgroups.com',
    icon: '/icons/Icon_Call.png',
  },
  {
    title: 'Support',
    description: 'Check out helpful resources, FAQs and developer tools.',
    action: 'Support Center',
    link: '/faq',
    icon: '/icons/Icon_CS.png',
  },
];

function ContactGrid() {
  return (
    <div className="px-6 pt-20 text-center">
      <h2 className="text-sm text-gray-500 uppercase mb-2">Any question</h2>
      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
        Still have a questions?
      </h1>
      <p className="text-gray-600 mx-auto mb-24">
        If you cannot find answer to your question in our FAQ, you can always contact us. We will answer to you shortly!
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 max-w-7xl mx-auto" >
        {contacts.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center text-center space-y-3">
            <div className="bg-[#F0F8F0]/70 rounded-2xl p-3 flex items-center justify-center">
              <img src={item.icon} alt={`${item.title} icon`} className="border border-dashed p-1 h-10 w-10 object-contain" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
            <a
              href={item.link}
              className={`text-green-700 font-semibold text-sm ${
                item.link === '#'
                  ? 'border px-4 py-1.5 rounded-md border-green-700 hover:bg-green-100 transition'
                  : ''
              }`}
            >
              {item.action}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactGrid;
