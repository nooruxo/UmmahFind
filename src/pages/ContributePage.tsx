import React from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {ArrowLeft, Flag, Info, PlusCircle, ShieldCheck} from 'lucide-react';
import {CANADIAN_PROVINCES} from '../data/locations';
import {ALL_FILTER_CATEGORIES} from '../data/categories';
import {Button} from '../components/common/Button';

export const ContributePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') === 'report' ? 'report' : 'submit';
  const prefilledResource = searchParams.get('resource') ?? '';

  const switchMode = (nextMode: 'submit' | 'report') => {
    const next = new URLSearchParams(searchParams);
    next.set('mode', nextMode);
    setSearchParams(next, {replace: true});
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#065F46] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-[#065F46]">Community Contributions · Stage One Preview</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#14212B]">
          {mode === 'submit' ? 'Submit a Community Resource' : 'Report Incorrect Information'}
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D66] leading-relaxed">
          {mode === 'submit'
            ? 'Preview the structured submission workflow designed for sharing verified public benefits, prayer spaces, food banks, and community services.'
            : 'Preview how community members will flag outdated addresses, closed programs, or inaccurate details for human review.'}
        </p>
      </div>

      {/* Explicit Stage One Placeholder Disclosure */}
      <div className="rounded-xl border border-[#D4AF67]/55 bg-[#FBF7EE] p-5 flex items-start gap-3 text-sm text-[#14212B]">
        <Info className="h-5 w-5 text-[#9A742B] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-[#102E2A]">Stage One Interface Placeholder Only</p>
          <p className="text-[#4A5D66] leading-relaxed">
            Community submissions and correction reports are not yet connected to a live backend
            moderation queue in Stage One. Form inputs below are provided for layout preview only
            and are not stored or transmitted. Full moderated submissions launch in Stage Two.
          </p>
        </div>
      </div>

      {/* Segmented Mode Switcher */}
      <div
        role="tablist"
        aria-label="Contribution workflow type"
        className="inline-flex rounded-xl border border-[#DCE5E0] bg-white p-1 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'submit'}
          onClick={() => switchMode('submit')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'submit'
              ? 'bg-[#065F46] text-[#F5F8F6]'
              : 'text-[#4A5D66] hover:text-[#14212B]'
          }`}
        >
          <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          Submit a Resource
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'report'}
          onClick={() => switchMode('report')}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'report'
              ? 'bg-[#065F46] text-[#F5F8F6]'
              : 'text-[#4A5D66] hover:text-[#14212B]'
          }`}
        >
          <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
          Report Incorrect Information
        </button>
      </div>

      {/* Preview Form (explicitly disabled submit so zero fake confirmation occurs) */}
      <section className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-6">
        {mode === 'submit' ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="preview-title" className="block text-sm font-medium text-[#14212B]">
                Resource Name
              </label>
              <input
                id="preview-title"
                type="text"
                disabled
                placeholder="e.g., Neighbourhood Community Food Bank (Stage Two)"
                className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="preview-category" className="block text-sm font-medium text-[#14212B]">
                  Category
                </label>
                <select
                  id="preview-category"
                  disabled
                  defaultValue=""
                  className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
                >
                  <option value="">Select category (Stage Two)</option>
                  {ALL_FILTER_CATEGORIES.filter((c) => c !== 'All Categories').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="preview-province" className="block text-sm font-medium text-[#14212B]">
                  Province or Territory
                </label>
                <select
                  id="preview-province"
                  disabled
                  defaultValue=""
                  className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
                >
                  <option value="">Select province (Stage Two)</option>
                  {CANADIAN_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="preview-url" className="block text-sm font-medium text-[#14212B]">
                Official Source Website (Optional)
              </label>
              <input
                id="preview-url"
                type="url"
                disabled
                placeholder="https://official-organization-source.ca (Stage Two)"
                className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="preview-notes" className="block text-sm font-medium text-[#14212B]">
                Description & Helpful Details
              </label>
              <textarea
                id="preview-notes"
                rows={4}
                disabled
                placeholder="Summary of support offered, hours, or accessibility details (Stage Two)..."
                className="w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] p-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="report-resource-id" className="block text-sm font-medium text-[#14212B]">
                Listing Name or Reference ID
              </label>
              <input
                id="report-resource-id"
                type="text"
                disabled
                defaultValue={prefilledResource}
                placeholder="e.g., Resource title or ID (Stage Two)"
                className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="report-issue-type" className="block text-sm font-medium text-[#14212B]">
                What needs updating?
              </label>
              <select
                id="report-issue-type"
                disabled
                defaultValue=""
                className="min-h-[44px] w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] px-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              >
                <option value="">Select issue type (Stage Two)</option>
                <option value="hours">Outdated hours or address</option>
                <option value="closed">Program or location closed</option>
                <option value="link">Broken official source link</option>
                <option value="accuracy">Inaccurate eligibility or facility note</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="report-details" className="block text-sm font-medium text-[#14212B]">
                Correction Details
              </label>
              <textarea
                id="report-details"
                rows={4}
                disabled
                placeholder="Describe the updated information or official link for human verification (Stage Two)..."
                className="w-full rounded-lg border border-[#DCE5E0] bg-[#F5F8F6] p-3.5 text-sm text-[#4A5D66] disabled:cursor-not-allowed"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#EDF3EF] pt-5">
          <div className="flex items-center gap-2 text-xs text-[#4A5D66]">
            <ShieldCheck className="h-4 w-4 text-[#065F46] shrink-0" aria-hidden="true" />
            <span>Every future community update requires human review before publication.</span>
          </div>

          <Button disabled title="Submission backend launches in Stage Two">
            Available in Stage Two
          </Button>
        </div>
      </section>
    </div>
  );
};
