import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, Search, ShieldCheck, Layers } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { OrderRecord } from '../types';

export const ServicesPage: React.FC = () => (
  <div className="bg-gray-50 min-h-screen py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Commercial Capabilities
        </span>
        <h1 className="font-display font-bold text-4xl text-ink-900 mt-2">
          End-to-End Commercial Printing Services
        </h1>
        <p className="text-ink-500 mt-3 text-base">
          From prepress color calibration and large-format UV flatbed production to trade show booth
          fabrication and nationwide commercial freight.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: 'Large Format & Architectural Signage',
            desc: 'Up to 10ft seamless wide-format vinyl banners, mesh scrim, rigid Sintra PVC, and aluminum Dibond.',
          },
          {
            title: 'Corporate Identity & Offset Print',
            desc: '16pt & 32pt cotton business cards, Spot UV collateral, tri-fold brochures, and presentation folders.',
          },
          {
            title: 'Trade Show & Event Fabrication',
            desc: 'Retractable roll-up stands, tension fabric backdrops, step-and-repeat walls, and floor decals.',
          },
          {
            title: 'Prepress Artwork Verification',
            desc: 'Every uploaded PDF/TIFF/PNG is reviewed by prepress specialists for bleed, resolution, and die-lines.',
          },
          {
            title: 'Vehicle & Fleet Wrap Graphics',
            desc: '3M Controltac cast vinyl wraps, perforated window vision, and magnetic commercial vehicle signs.',
          },
          {
            title: 'Custom Structural Packaging',
            desc: 'Short-run and enterprise-run corrugated mailer boxes, product sleeves, and waterproof roll labels.',
          },
        ].map((s) => (
          <div key={s.title} className="bg-white border border-gray-200 rounded-xl p-6 space-y-3">
            <Layers className="w-6 h-6 text-brand-600" />
            <h2 className="font-display font-bold text-lg text-ink-900">{s.title}</h2>
            <p className="text-sm text-ink-500 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const AboutPage: React.FC = () => (
  <div className="bg-white min-h-screen py-16">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">About Us</span>
      <h1 className="font-display font-bold text-4xl text-ink-900">
        Precision Commercial Printing Built for Modern Brands
      </h1>
      <p className="text-ink-600 text-lg leading-relaxed">
        Idea Print combines industrial G7-calibrated printing presses with an intuitive digital
        ordering and prepress workflow. Whether you are launching a retail flagship, outfitting a
        trade show pavilion, or ordering 5,000 executive business cards, our production floor
        delivers consistent color, durable substrates, and reliable dispatch.
      </p>
      <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
        <div>
          <p className="font-display font-extrabold text-3xl text-brand-600">14+</p>
          <p className="text-sm text-ink-500 mt-1">Commercial Print Categories</p>
        </div>
        <div>
          <p className="font-display font-extrabold text-3xl text-brand-600">1440 DPI</p>
          <p className="text-sm text-ink-500 mt-1">UV-Cured Flatbed & Roll Output</p>
        </div>
        <div>
          <p className="font-display font-extrabold text-3xl text-brand-600">24–48 hr</p>
          <p className="text-sm text-ink-500 mt-1">Express Production Turnaround</p>
        </div>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            Contact & Quotes
          </span>
          <h1 className="font-display font-bold text-3xl text-ink-900">
            Speak with a Commercial Print Specialist
          </h1>
          <p className="text-sm text-ink-500">
            Need custom structural dielines, bulk fleet pricing, or enterprise account terms? Send us
            your specifications.
          </p>
          <div className="space-y-3 text-sm text-ink-700">
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-brand-600" /> 2617 S Main St, Stafford, TX 77477, United States
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-600" /> +1 (281) 236-1368
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-600" /> ideaprinthouston@gmail.com
            </p>
          </div>
        </div>

        <div className="md:col-span-7 bg-white border border-gray-200 rounded-2xl p-8">
          {sent ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h2 className="font-display font-bold text-xl text-ink-900">Quote Request Received</h2>
              <p className="text-sm text-ink-500">
                Our prepress & estimating desk will respond within 4 business hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Full Name"
                  className="px-4 py-2.5 text-sm border border-gray-300 rounded-lg"
                />
                <input
                  type="email"
                  required
                  placeholder="Business Email"
                  className="px-4 py-2.5 text-sm border border-gray-300 rounded-lg"
                />
              </div>
              <input
                required
                placeholder="Project / Product (e.g. 10x 4x8 Vinyl Banners)"
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg"
              />
              <textarea
                rows={4}
                required
                placeholder="Dimensions, material preferences, target delivery date..."
                className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700"
              >
                Submit Quote Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [orderNum, setOrderNum] = useState(searchParams.get('order') || 'IP-2026-1042');
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await apiRequest<OrderRecord>(`/orders/${encodeURIComponent(orderNum.trim())}`);
      setOrder(data);
    } catch (err) {
      setOrder(null);
      setError(err instanceof Error ? err.message : 'Order not found');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="font-display font-bold text-3xl text-ink-900">Track Your Print Order</h1>
          <p className="text-sm text-ink-500 mt-1">
            Enter your order number (e.g. <code>IP-2026-1042</code>) to view live press &
            dispatch milestones.
          </p>
        </div>

        <form onSubmit={handleTrack} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={orderNum}
              onChange={(e) => setOrderNum(e.target.value)}
              placeholder="Order Number (e.g. IP-2026-1042)"
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl text-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700"
          >
            Track Order
          </button>
        </form>

        {error && <p className="text-sm text-red-600 text-center">{error}</p>}

        {order && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-4 border-b border-gray-100 pb-4">
              <div>
                <h2 className="font-mono font-bold text-xl text-ink-900">{order.orderNumber}</h2>
                <p className="text-xs text-ink-500">
                  {order.customerName} • {order.deliveryMethod}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold">
                {order.status.replace(/_/g, ' ')}
              </span>
            </div>

            <div className="space-y-4">
              {order.timeline.map((ev, idx) => (
                <div key={idx} className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{ev.title}</p>
                    <p className="text-xs text-ink-500">{ev.description}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {new Date(ev.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
