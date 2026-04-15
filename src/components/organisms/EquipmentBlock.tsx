import SectionTitle from "../atoms/SectionTitle";
import {
  type GearItem,
  newGearId,
  detectDamageType,
} from "../../data/equipment";

export type { GearItem };

// ── Item row ──────────────────────────────────────────────────
interface ItemRowProps {
  item: GearItem;
  onChange: (updated: GearItem) => void;
  onRemove: () => void;
}

function ItemRow({ item, onChange, onRemove }: ItemRowProps) {
  const isEquippable = item.type === "weapon" || item.type === "armor";
  const detectedType =
    item.type === "weapon" ? detectDamageType(item.property) : "";

  return (
    <div className="gear-row">
      <div className="gear-cell gear-cell-equip">
        {isEquippable ? (
          <input
            type="checkbox"
            title="Equipped"
            checked={item.equipped}
            onChange={(e) => onChange({ ...item, equipped: e.target.checked })}
          />
        ) : (
          <span className="gear-equip-spacer" />
        )}
      </div>

      <div className="gear-cell gear-cell-name">
        <input
          className="gear-name-input"
          value={item.name}
          placeholder="Name…"
          onChange={(e) => onChange({ ...item, name: e.target.value })}
        />
      </div>

      <div className="gear-cell gear-cell-type">
        <select
          className="gear-type-select"
          value={item.type}
          onChange={(e) =>
            onChange({ ...item, type: e.target.value as GearItem["type"] })
          }
        >
          <option value="weapon">Weapon</option>
          <option value="armor">Armor</option>
          <option value="gear">Gear</option>
          <option value="consumable">Consumable</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="gear-cell gear-cell-prop">
        <input
          className="gear-prop-input"
          value={item.property}
          placeholder={
            item.type === "weapon" ? "e.g. +7, 1d8+3, Slashing" : "Properties…"
          }
          onChange={(e) => onChange({ ...item, property: e.target.value })}
        />
        {detectedType && detectedType !== "—" && (
          <span className="gear-type-tag">{detectedType}</span>
        )}
      </div>

      <div className="gear-cell gear-cell-remove">
        <button className="gear-remove-btn" title="Remove" onClick={onRemove}>
          ✕
        </button>
      </div>
    </div>
  );
}

// ── List (Equipment or Backpack) ──────────────────────────────
interface ListProps {
  label: string;
  items: GearItem[];
  onAdd: () => void;
  onChange: (id: number, updated: GearItem) => void;
  onRemove: (id: number) => void;
}

function ItemList({ label, items, onAdd, onChange, onRemove }: ListProps) {
  return (
    <div className="section-card gear-list-card">
      <div className="gear-table">
        <div className="gear-row gear-row-header">
          <div className="gear-cell gear-cell-equip gear-col-label">Equip</div>
          <div className="gear-cell gear-cell-name  gear-col-label">Name</div>
          <div className="gear-cell gear-cell-type  gear-col-label">Type</div>
          <div className="gear-cell gear-cell-prop  gear-col-label">
            Property
          </div>
          <div className="gear-cell gear-cell-remove" />
        </div>

        {items.length === 0 && (
          <span className="gear-empty">No items yet.</span>
        )}
        {items.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            onChange={(updated) => onChange(item.id, updated)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </div>

      <button className="gear-add-btn" onClick={onAdd}>
        + Add Item
      </button>
      <SectionTitle>{label}</SectionTitle>
    </div>
  );
}

// ── Block ─────────────────────────────────────────────────────
interface Props {
  equipment: GearItem[];
  backpack: GearItem[];
  onEquipmentChange: (items: GearItem[]) => void;
  onBackpackChange: (items: GearItem[]) => void;
}

export default function EquipmentBlock({
  equipment,
  backpack,
  onEquipmentChange,
  onBackpackChange,
}: Props) {
  function add(items: GearItem[], setItems: (v: GearItem[]) => void) {
    setItems([
      ...items,
      {
        id: newGearId(),
        name: "",
        type: "gear",
        equipped: false,
        property: "",
      },
    ]);
  }
  function update(
    items: GearItem[],
    setItems: (v: GearItem[]) => void,
    id: number,
    updated: GearItem,
  ) {
    setItems(items.map((it) => (it.id === id ? updated : it)));
  }
  function remove(
    items: GearItem[],
    setItems: (v: GearItem[]) => void,
    id: number,
  ) {
    setItems(items.filter((it) => it.id !== id));
  }

  return (
    <div className="equipment-section">
      <ItemList
        label="Equipment"
        items={equipment}
        onAdd={() => add(equipment, onEquipmentChange)}
        onChange={(id, u) => update(equipment, onEquipmentChange, id, u)}
        onRemove={(id) => remove(equipment, onEquipmentChange, id)}
      />
      <ItemList
        label="Backpack"
        items={backpack}
        onAdd={() => add(backpack, onBackpackChange)}
        onChange={(id, u) => update(backpack, onBackpackChange, id, u)}
        onRemove={(id) => remove(backpack, onBackpackChange, id)}
      />
    </div>
  );
}
