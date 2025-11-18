import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { cardsAPI } from '../services/api';
import { FiMail, FiPhone, FiCreditCard, FiDownload, FiShare2 } from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import html2canvas from 'html2canvas';

const CardView = () => {
  const { shareToken } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const cardRef = useRef(null);

  useEffect(() => {
    fetchCard();
  }, [shareToken]);

  const fetchCard = async () => {
    try {
      setLoading(true);
      const response = await cardsAPI.getByToken(shareToken);
      setCard(response.data);
    } catch (err) {
      setError('Card not found');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadImage = async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: null,
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `${card.name}-contact-card.png`;
      link.click();
    } catch (err) {
      console.error('Failed to generate image:', err);
      alert('Failed to download image');
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${card.name}'s Contact Card`,
        text: `Check out ${card.name}'s contact information`,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {error || 'Card not found'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            The contact card you're looking for doesn't exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 mb-6">
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <FiShare2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button
            onClick={handleDownloadImage}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg shadow-lg hover:bg-primary-700 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>

        {/* Contact Card */}
        <div
          ref={cardRef}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-primary-500 to-purple-500 h-32"></div>

          {/* Profile Section */}
          <div className="px-8 pb-8 -mt-16">
            {card.image_url ? (
              <img
                src={card.image_url}
                alt={card.name}
                className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 object-cover mb-6"
              />
            ) : (
              <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 bg-gradient-to-br from-primary-400 to-purple-400 flex items-center justify-center text-4xl font-bold text-white mb-6">
                {card.name[0].toUpperCase()}
              </div>
            )}

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {card.name}
            </h1>

            {/* Contact Information */}
            <div className="space-y-4 mb-6">
              {card.email && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <FiMail className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Email</p>
                    <p className="text-gray-900 dark:text-white font-medium break-all">
                      {card.email}
                    </p>
                  </div>
                </div>
              )}

              {card.mobile && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <FiPhone className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Mobile</p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {card.mobile}
                    </p>
                  </div>
                </div>
              )}

              {card.pan && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <FiCreditCard className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">PAN</p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {card.pan}
                    </p>
                  </div>
                </div>
              )}

              {card.adhaar && (
                <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <FiCreditCard className="w-5 h-5 text-primary-600 dark:text-primary-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Adhaar</p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {card.adhaar}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Media Links */}
            {(card.facebook || card.instagram || card.twitter || card.youtube) && (
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase mb-4">
                  Connect on Social Media
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {card.facebook && (
                    <a
                      href={card.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      <FaFacebook className="w-5 h-5" />
                      <span className="font-medium">Facebook</span>
                    </a>
                  )}
                  {card.instagram && (
                    <a
                      href={card.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900/50 transition-colors"
                    >
                      <FaInstagram className="w-5 h-5" />
                      <span className="font-medium">Instagram</span>
                    </a>
                  )}
                  {card.twitter && (
                    <a
                      href={card.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-400 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      <FaTwitter className="w-5 h-5" />
                      <span className="font-medium">Twitter</span>
                    </a>
                  )}
                  {card.youtube && (
                    <a
                      href={card.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                    >
                      <FaYoutube className="w-5 h-5" />
                      <span className="font-medium">YouTube</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-8 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
            <p className="text-center text-xs text-gray-500 dark:text-gray-400">
              Powered by Quick Contact Share
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardView;
