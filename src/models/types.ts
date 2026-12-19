import type { Group } from 'three';

export type ModelOwner = 'A' | 'B';

export type MonumentId =
  | 'vitthala_temple' | 'musical_hall' | 'royal_palace' | 'palace_pavilion'
  | 'gopuram_virupaksha' | 'stone_chariot' | 'lotus_mahal' | 'elephant_stables' | 'mahanavami_dibba'
  | 'hemakuta_hill' | 'stepped_tank' | 'aqueduct' | 'nine_domed_mosque' | 'moorish_watchtower';
export type LandscapeId =
  | 'boulder_ridge' | 'boulder_cluster' | 'boulder_single'
  | 'tree_palm' | 'tree_banyan' | 'tree_banana' | 'coracle';
export type MarketId =
  | 'bazaar_mandapa' | 'stall_spice' | 'stall_gem' | 'stall_horse' | 'stall_porcelain' | 'stall_textile'
  | 'stall_betel' | 'gateway_zigzag' | 'wall_segment' | 'guild_hall' | 'warehouse'
  | 'coracle_jetty' | 'anegundi_bastion' | 'kamalapura_arch'
  | 'house_residence' | 'tavern_inn' | 'foreign_house'
  | 'tier_scaffold' | 'imperial_banner_arch' | 'player_stand';
export type CharacterId =
  | 'player_trader' | 'npc_portuguese' | 'npc_italian' | 'npc_persian' | 'npc_guild_elder'
  | 'npc_royal_guard' | 'npc_scholar_poet' | 'npc_broker' | 'npc_farmer' | 'npc_crowd' | 'warhorse';
export type ModelId = MonumentId | LandscapeId | MarketId | CharacterId;

/** Axis-aligned box on the ground plane in model space: centre x/z, full width/depth. */
export interface ColliderBox { x: number; z: number; w: number; d: number }

export interface ModelMeta {
  readonly id: ModelId;
  readonly owner: ModelOwner;
  readonly label: string;
  /** Full extents in world units: x, z, and height above y = 0. Geometry must stay inside. */
  readonly w: number; readonly d: number; readonly h: number;
  /** How far geometry may reach below y = 0 (only stepped_tank is > 0). */
  readonly below: number;
  /** z of the footprint's centre relative to the pivot. 0 for everything except player_trader (cart trails behind). */
  readonly originZ: number;
  readonly maxTris: number;
  /** First entry is the default variant. */
  readonly variants: readonly string[];
  /** Solid ground areas. An empty array means walk-through. */
  readonly colliders: readonly ColliderBox[];
  /** Named Object3D children that must exist (animated parts and attachment points). */
  readonly parts: readonly string[];
  /** Root must hold exactly one mesh so the world can draw it with InstancedMesh. */
  readonly instanced: boolean;
}

export interface BuildOptions { seed?: number; variant?: string }
export type ModelBuilder = (opts?: BuildOptions) => Group;
export type BuilderMap<K extends ModelId> = { readonly [P in K]: ModelBuilder };
