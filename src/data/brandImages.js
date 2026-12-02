export function brandImageSources(asset, widths) {
  return widths.map(width => '/images/velora-' + asset + '-' + width + '.webp ' + width + 'w').join(', ');
}

export const campaignWidths = [480, 960, 1440];
export const homeCampaignSizes = '(max-width: 760px) 100vw, (max-width: 1020px) 50vw, (max-width: 1460px) 58vw, 784px';
