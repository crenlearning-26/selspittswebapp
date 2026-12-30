import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const CUSTOM_PROVIDERS_STORAGE_KEY = "selspitts_custom_providers";

export const PROVIDER_SERVICE_CHOICES = [
  "Drug and Alcohol Testing",
  "DNA Testing",
  "Non-Job Related Drug and Alcohol Testing",
  "DOT Collection",
];

export const US_STATES_AND_TERRITORIES = [
  "Alabama",
  "Alaska",
  "American Samoa",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Guam",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Northern Mariana Islands",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Puerto Rico",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "U.S. Virgin Islands",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

export function loadCustomProviders() {
  try {
    const raw = localStorage.getItem(CUSTOM_PROVIDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function fetchAllProviders(initialProviders = []) {
  const customLocal = loadCustomProviders();
  const byKey = new Map();

  [...initialProviders, ...customLocal].forEach((p) => {
    const key = `${(p.provider || "").toLowerCase()}|${(p.state || "").toLowerCase()}|${(
      p.phone || ""
    ).toLowerCase()}`;
    byKey.set(key, p);
  });

  try {
    const snap = await getDocs(collection(db, "directoryProviders"));
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data && data.provider) {
        const key = `${(data.provider || "").toLowerCase()}|${(data.state || "").toLowerCase()}|${(
          data.phone || ""
        ).toLowerCase()}`;
        byKey.set(key, { id: data.id || docSnap.id, ...data });
      }
    });
  } catch {
    // Firestore may not be enabled yet; local + initial providers still work
  }

  return Array.from(byKey.values());
}

export async function addProviderToDirectory({
  service,
  provider,
  address,
  city,
  state,
  phone,
  email,
  contactFirstName,
  contactLastName,
  notes,
  addedByEmail,
}) {
  const contactFullName = `${contactFirstName.trim()} ${contactLastName.trim()}`.trim();
  const autoNotes =
    notes && notes.trim()
      ? notes.trim()
      : `Address: ${address.trim()} • Contact: ${contactFullName} (${email.trim()})`;

  const newProvider = {
    id: Date.now(),
    service,
    provider: provider.trim(),
    address: address.trim(),
    city: (city || "").trim(),
    state,
    phone: phone.trim(),
    email: email.trim(),
    contactFirstName: contactFirstName.trim(),
    contactLastName: contactLastName.trim(),
    contactName: contactFullName,
    notes: autoNotes,
    addedByEmail: addedByEmail || "Member",
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = loadCustomProviders();
    localStorage.setItem(CUSTOM_PROVIDERS_STORAGE_KEY, JSON.stringify([...existing, newProvider]));
  } catch {
    // Ignore storage errors
  }

  try {
    await addDoc(collection(db, "directoryProviders"), newProvider);
  } catch {
    // Firestore may not be enabled yet; local fallback remains active
  }

  return newProvider;
}
