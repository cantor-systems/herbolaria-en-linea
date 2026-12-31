import type { presentations } from './commercial';

type ProductKey = typeof presentations[number]['key'];
type ContactKey = ProductKey | 'advisor';

// Only registered campaign codes can enter a simulated record.
const campaigns = ['M01'] as const;
const itemIds = { tea: 'P01', drops: 'P02', caps: 'P03' } as const;

// Offline adapter. The caller owns one instance per simulated visit.
export function createCampaignSimulation(campaign: unknown) {
  const campaignId = campaigns.find(code => code === campaign);
  const viewed = new Set<ProductKey>();

  return {
    viewItem(key: ProductKey) {
      if (!campaignId || !Object.hasOwn(itemIds, key) || viewed.has(key)) return null;
      viewed.add(key);
      return { event: 'view_item', campaign_id: campaignId, item_id: itemIds[key] } as const;
    },

    whatsappClick(key: ContactKey) {
      if (!campaignId) return null;
      if (key === 'advisor') {
        return { event: 'click_whatsapp', campaign_id: campaignId, placement: 'advisor' } as const;
      }
      if (!Object.hasOwn(itemIds, key)) return null;
      return { event: 'click_whatsapp', campaign_id: campaignId, item_id: itemIds[key] } as const;
    },
  };
}
