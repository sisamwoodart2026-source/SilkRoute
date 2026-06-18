import React, { useState, useEffect } from "react";
import { MenuItem } from "../types";
import { INITIAL_MENU_ITEMS } from "../data";
import { Search, Plus, Trash2, Edit2, Check, X, ShieldAlert, Sparkles, AlertTriangle, Coffee, UtensilsCrossed, Moon, Star, RefreshCw, MessageSquare } from "lucide-react";

export function TodaysSpecial() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDiet, setSelectedDiet] = useState<"All" | "Veg" | "NonVeg">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Checkout and Order Form States
  const [activeOrderItem, setActiveOrderItem] = useState<MenuItem | null>(null);
  const [orderForm, setOrderForm] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    quantity: 1,
    notes: ""
  });
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [orderSqlInstructions, setOrderSqlInstructions] = useState<string | null>(null);
  const [orderCompletedSuccess, setOrderCompletedSuccess] = useState(false);
  
  // Admin Authorization State
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [showAdminPanelForm, setShowAdminPanelForm] = useState(false);
  const [authError, setAuthError] = useState("");
  
  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<MenuItem>>({});
  
  // Adding state
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<Omit<MenuItem, "id">>({
    name: "",
    description: "",
    price: "₹",
    category: "Lunch",
    isVeg: true,
    isPopular: false
  });

  // Load menu from localStorage, pre-seed if empty
  useEffect(() => {
    const savedMenu = localStorage.getItem("SILK_ROUTE_MENU");
    if (savedMenu) {
      try {
        setMenuItems(JSON.parse(savedMenu));
      } catch (e) {
        setMenuItems(INITIAL_MENU_ITEMS);
      }
    } else {
      setMenuItems(INITIAL_MENU_ITEMS);
      localStorage.setItem("SILK_ROUTE_MENU", JSON.stringify(INITIAL_MENU_ITEMS));
    }
  }, []);

  // Sync menu state back to localStorage
  const saveMenuToStorage = (updatedMenu: MenuItem[]) => {
    setMenuItems(updatedMenu);
    localStorage.setItem("SILK_ROUTE_MENU", JSON.stringify(updatedMenu));
  };

  // Reset menu back to initial pre-seeded values (useful for demo/recovery)
  const handleResetMenu = () => {
    if (window.confirm("Are you sure you want to reset the menu to original specials?")) {
      saveMenuToStorage(INITIAL_MENU_ITEMS);
      setEditingId(null);
      setShowAddForm(false);
    }
  };

  // Authenticate staff admin
  const handleAdminAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword.toLowerCase() === "vivek" || adminPassword === "92704") {
      setIsAdmin(true);
      setShowAdminPanelForm(false);
      setAdminPassword("");
      setAuthError("");
    } else {
      setAuthError("Incorrect credentials. Please verify contact reference.");
    }
  };

  // Toggle Admin State Off
  const handleAdminLogout = () => {
    setIsAdmin(false);
    setEditingId(null);
    setShowAddForm(false);
  };

  // Handle Edit Action Click
  const startEditing = (item: MenuItem) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  // Save changes
  const saveChanges = (id: string) => {
    const updated = menuItems.map((item) => {
      if (item.id === id) {
        return { ...item, ...editForm } as MenuItem;
      }
      return item;
    });
    saveMenuToStorage(updated);
    setEditingId(null);
    setEditForm({});
  };

  // Cancel Edit Mode
  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  // Delete Action
  const handleDeleteItem = (id: string, name: string) => {
    if (window.confirm(`Remove "${name}" from today's specials?`)) {
      const filtered = menuItems.filter((i) => i.id !== id);
      saveMenuToStorage(filtered);
    }
  };

  // Add Item Submit
  const handleAddItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addForm.name || !addForm.price || !addForm.description) {
      alert("Please fill all required inputs.");
      return;
    }
    const newItem: MenuItem = {
      id: "cust_" + Date.now().toString(),
      ...addForm
    } as MenuItem;

    const updatedMenu = [newItem, ...menuItems];
    saveMenuToStorage(updatedMenu);
    
    // Reset Add Form
    setAddForm({
      name: "",
      description: "",
      price: "₹",
      category: "Lunch",
      isVeg: true,
      isPopular: false
    });
    setShowAddForm(false);
  };

  // Filters logic
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesDiet =
      selectedDiet === "All" ||
      (selectedDiet === "Veg" && item.isVeg) ||
      (selectedDiet === "NonVeg" && !item.isVeg);
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesDiet && matchesSearch;
  });

  // Calculate order WhatsApp link
  const getWhatsAppOrderLink = (item: MenuItem) => {
    const baseMsg = `Hi Silk Route Diner, I'd like to order today's special: *${item.name}* (${item.price}). Please confirm package details.`;
    return `https://wa.me/919270434070?text=${encodeURIComponent(baseMsg)}`;
  };

  // Submit the formal food order to express backend route and then on to Supabase
  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrderItem) return;

    if (!orderForm.customerName || !orderForm.customerPhone || !orderForm.customerAddress) {
      setOrderError("Please fill in all required customer details.");
      return;
    }

    if (orderForm.customerPhone.length < 10) {
      setOrderError("Please enter a valid 10-digit Indian phone number.");
      return;
    }

    setOrderSubmitting(true);
    setOrderError("");
    setOrderSqlInstructions(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...orderForm,
          itemName: activeOrderItem.name,
          price: activeOrderItem.price
        })
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.code === "TABLE_NOT_FOUND" && result.sqlNeeded) {
          setOrderSqlInstructions(result.sqlNeeded);
          setOrderError("Table 'meal_orders' is missing in your Supabase project. See SQL setup below!");
        } else if (result.code === "RLS_ERROR" && result.sqlNeeded) {
          setOrderSqlInstructions(result.sqlNeeded);
          setOrderError(result.error);
        } else {
          setOrderError(result.error || "Failed to sync order details to your Supabase account.");
        }
        return;
      }

      setOrderCompletedSuccess(true);
      
      // Auto-trigger WhatsApp message dispatch
      const waLink = handleOrderWhatsAppForward(activeOrderItem);
      window.open(waLink, "_blank");
    } catch (err: any) {
      console.error(err);
      setOrderError("Failed to reach server API proxy. Let's make sure the backend is active.");
    } finally {
      setOrderSubmitting(false);
    }
  };

  const handleOrderWhatsAppForward = (item: MenuItem) => {
    const total = Number(item.price.replace(/[^0-9]/g, "")) * orderForm.quantity;
    const formattedPrice = isNaN(total) || total === 0 ? item.price : `₹${total}`;
    
    const text = `Hi Silk Route Diner, I've just placed a food order via your website:\n\n` +
      `*Dish:* ${item.name}\n` +
      `*Price:* ${item.price} x ${orderForm.quantity} pcs = *${formattedPrice}*\n` +
      `*Name:* ${orderForm.customerName}\n` +
      `*Phone:* ${orderForm.customerPhone}\n` +
      `*Delivery Address:* ${orderForm.customerAddress}\n` +
      `*Notes:* ${orderForm.notes || "None"}\n\n` +
      `Please confirm cooking time and delivery slot. Thank you!`;
    
    return `https://wa.me/919270434070?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="todays-special" className="relative py-24 bg-[#111111]">
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.02)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-space text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            FRESHLY CURATED DAILY
          </span>
          <h3 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#F8F6F0] mb-6 tracking-tight leading-tight">
            Today’s <span className="not-italic font-space font-bold gold-gradient-text">Special Menu</span>
          </h3>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto opacity-60 mb-6" />
          <p className="font-sans font-light text-[#F8F6F0]/75 text-sm sm:text-base leading-relaxed">
            Real-time updates straight from Vivek's kitchen. Fresh ingredients, exquisite traditional spices, cook-to-perfection recipes served daily.
          </p>
        </div>

        {/* Categories Bar & Search Toolbar */}
        <div className="glass-panel p-4 rounded-xl border border-gold-400/5 mb-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["All", "Breakfast", "Lunch", "Dinner", "Chef Special"].map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  type="button"
                  className={`px-4 py-2 font-space text-xs font-semibold rounded-md border tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-gold-400 border-gold-400 text-[#111111] shadow-md shadow-gold-500/10"
                      : "border-gold-400/10 bg-[#1C1C1C] hover:border-gold-400/40 text-[#F8F6F0]/80 hover:text-white"
                  }`}
                >
                  {cat === "Chef Special" ? "★ Chef Specials" : cat}
                </button>
              );
            })}
          </div>

          {/* Search, Diet, Admin Actions Row */}
          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-center">
            {/* Veg / Non-Veg Filtering */}
            <div className="flex items-center gap-1.5 p-1 bg-[#1C1C1C] rounded-md border border-gold-400/10">
              {(["All", "Veg", "NonVeg"] as const).map((diet) => (
                <button
                  key={diet}
                  onClick={() => setSelectedDiet(diet)}
                  type="button"
                  className={`px-3 py-1.5 font-space text-[10px] uppercase font-bold rounded cursor-pointer transition-colors duration-250 ${
                    selectedDiet === diet
                      ? diet === "Veg"
                        ? "bg-emerald-600/25 border border-emerald-500 text-emerald-400"
                        : diet === "NonVeg"
                        ? "bg-red-600/25 border border-red-500 text-red-400"
                        : "bg-gold-400/10 border border-gold-400/30 text-gold-400"
                      : "text-[#F8F6F0]/50 hover:text-[#F8F6F0]/80"
                  }`}
                >
                  {diet === "Veg" ? "🥦 Veg" : diet === "NonVeg" ? "🍗 Non-Veg" : "All"}
                </button>
              ))}
            </div>

            {/* Keyword Search Input */}
            <div className="relative w-full max-w-xs sm:w-64">
              <span className="absolute inset-y-0 left-3 flex items-center text-[#F8F6F0]/40">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search specials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full font-sans text-sm bg-[#1C1C1C] border border-gold-400/10 rounded-md py-2.5 pl-10 pr-4 text-[#F8F6F0] focus:outline-none focus:border-gold-500/50 placeholder-[#F8F6F0]/30 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Admin Panels Trigger & State */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 py-2 border-b border-gold-400/5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-space text-[10px] tracking-widest text-[#F8F6F0]/60 uppercase">
              Current Specials Status: LIVE & FRESH
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Master Reset (Only if Admin is True) */}
            {isAdmin && (
              <button
                onClick={handleResetMenu}
                title="Reset menu back to premium default list"
                className="flex items-center gap-1.5 px-3 py-1.5 border border-red-500/20 bg-red-500/5 hover:bg-red-550/15 text-red-400 font-space text-[11px] rounded transition-colors duration-250 cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                Reset Defaults
              </button>
            )}

            {/* Staff Edit Trigger */}
            {!isAdmin ? (
              <button
                onClick={() => setShowAdminPanelForm(!showAdminPanelForm)}
                className="flex items-center gap-1.5 px-4.5 py-1.5 border border-gold-400/20 bg-gold-400/5 hover:bg-gold-400/10 text-gold-400 font-space text-[11px] font-semibold tracking-wider uppercase rounded-md transition-all duration-300 cursor-pointer"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Staff Admin Mode
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 text-[10px] font-space tracking-widest uppercase">
                  <Sparkles className="h-3 w-3" />
                  Staff Panel Active
                </div>
                <button
                  onClick={handleAdminLogout}
                  className="px-3 py-1.5 bg-[#2D2D2D]/90 border border-gold-400/10 text-xs font-space font-medium text-[#F8F6F0]/80 hover:text-white rounded hover:border-gold-400/40 transition-colors duration-250 cursor-pointer"
                >
                  Exit Admin
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Visual form to log into Admin */}
        {showAdminPanelForm && !isAdmin && (
          <form
            onSubmit={handleAdminAuthSubmit}
            className="w-full max-w-md mx-auto mb-8 p-6 rounded-xl border border-[#D4AF37]/30 bg-[#1C1C1C] text-left animate-slide-in relative"
          >
            <button
              onClick={() => {
                setShowAdminPanelForm(false);
                setAuthError("");
              }}
              type="button"
              className="absolute top-4 right-4 text-[#F8F6F0]/40 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            
            <h4 className="font-space font-bold text-base text-[#FAF6E6] mb-2 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-gold-400" />
              Staff Security Access
            </h4>
            <p className="font-sans text-xs text-[#F8F6F0]/65 mb-4 leading-relaxed">
              Enter VIP reference name (e.g., 'Vivek') or matching official contact code to unlock instant real-time live editing of today's special section.
            </p>

            <div className="flex gap-2.5">
              <input
                type="password"
                required
                placeholder="Access Password..."
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="flex-1 bg-[#111111] border border-gold-400/25 rounded px-3 py-2 text-sm text-[#F8F6F0] focus:outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                className="px-4.5 py-2 bg-gold-400 hover:bg-gold-350 text-[#111111] font-space font-bold text-xs rounded transition-colors duration-250 cursor-pointer"
              >
                Unlock Panel
              </button>
            </div>
            {authError && (
              <p className="font-space text-[10px] text-red-400 mt-2 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3 shrink-0" />
                {authError}
              </p>
            )}
          </form>
        )}

        {/* Admin: Create New Special Item Form */}
        {isAdmin && (
          <div className="mb-10 block text-left">
            {!showAddForm ? (
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4AF37] hover:bg-[#BCA02B] text-[#111111] font-space font-bold text-xs tracking-wider uppercase rounded-md shadow-lg transition-all duration-300 cursor-pointer"
              >
                <Plus className="h-4 w-4 stroke-[3]" />
                Add Today's New Special
              </button>
            ) : (
              <form
                onSubmit={handleAddItemSubmit}
                className="p-6 rounded-xl border border-gold-400/20 bg-[#1C1C1C] animate-slide-in"
              >
                <div className="flex items-center justify-between mb-4 border-b border-gold-400/5 pb-2">
                  <h4 className="font-space font-bold text-base text-gold-400 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-gold-400" />
                    Publish Realtime Special Item
                  </h4>
                  <button
                    onClick={() => setShowAddForm(false)}
                    type="button"
                    className="text-[#F8F6F0]/40 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Item Name */}
                  <div className="md:col-span-4">
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Dish Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={addForm.name}
                      onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                      placeholder="e.g. Royal Ghee Masala Khichdi"
                      className="w-full bg-[#111111] border border-gold-400/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Price *
                    </label>
                    <input
                      type="text"
                      required
                      value={addForm.price}
                      onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
                      placeholder="₹"
                      className="w-full bg-[#111111] border border-gold-400/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  {/* Category */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Menu Category *
                    </label>
                    <select
                      value={addForm.category}
                      onChange={(e) => setAddForm({ ...addForm, category: e.target.value as any })}
                      className="w-full bg-[#111111] border border-gold-400/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
                    >
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                      <option value="Chef Special">Chef Special</option>
                    </select>
                  </div>

                  {/* Diet Toggles */}
                  <div className="md:col-span-3 flex gap-4 items-center h-full pt-4">
                    <label className="flex items-center gap-2 text-xs text-[#F8F6F0]/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addForm.isVeg}
                        onChange={(e) => setAddForm({ ...addForm, isVeg: e.target.checked })}
                        className="rounded border-[#D4AF37]/35 accent-[#D4AF37]"
                      />
                      Is Vegetarian 🥦
                    </label>

                    <label className="flex items-center gap-2 text-xs text-[#F8F6F0]/80 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addForm.isPopular || false}
                        onChange={(e) => setAddForm({ ...addForm, isPopular: e.target.checked })}
                        className="rounded border-[#D4AF37]/35 accent-[#D4AF37]"
                      />
                      Mark Popular Tag ★
                    </label>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-12">
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Visual Description *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={addForm.description}
                      onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                      placeholder="Write 1-2 sentences highlighting ingredients, taste notes, textures details..."
                      className="w-full bg-[#111111] border border-gold-400/10 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500 resize-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 hover:bg-[#2D2D2D] text-xs font-space font-medium text-[#F8F6F0]/80 rounded transition-colors duration-250 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-550 text-white font-space font-bold text-xs rounded shadow-md transition-colors duration-250 cursor-pointer"
                  >
                    Publish to Live Site
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="glass-panel p-16 rounded-xl border border-gold-400/10 text-center">
            <AlertTriangle className="h-10 w-10 text-gold-400/60 mx-auto mb-4" />
            <h4 className="font-space font-bold text-lg text-[#F8F6F0] mb-2">No Matching Specials Found</h4>
            <p className="font-sans text-sm text-[#F8F6F0]/60 max-w-sm mx-auto">
              Try updating search characters or click other filters. Admins can log in to re-init full lists easily.
            </p>
          </div>
        )}

        {/* Dynamic Specials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {filteredItems.map((item) => {
            const isEditing = editingId === item.id;
            
            return (
              <div
                key={item.id}
                className={`relative p-6 rounded-xl border glass-panel transition-all duration-300 ${
                  item.isPopular ? "border-[#D4AF37]/30 bg-gradient-to-br from-[#1C1C1C] to-[#111111]" : "border-gold-400/10 bg-[#1C1C1C]/40"
                } hover:border-[#D4AF37]/30 shadow-lg`}
              >
                {/* Visual Category Icon Indicator overlay */}
                <span className="absolute top-4 right-4 pointer-events-none opacity-[0.03] text-[#F8F6F0]">
                  {item.category === "Breakfast" && <Coffee className="h-14 w-14" />}
                  {item.category === "Lunch" && <UtensilsCrossed className="h-14 w-14" />}
                  {item.category === "Dinner" && <Moon className="h-14 w-14" />}
                  {item.category === "Chef Special" && <Star className="h-14 w-14 fill-white" />}
                </span>

                {/* Popular Badge */}
                {item.isPopular && !isEditing && (
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 mb-3 rounded-full bg-gold-400/15 border border-gold-400/30 text-gold-400 text-[9px] font-space tracking-widest font-bold uppercase">
                    <Star className="h-2.5 w-2.5 fill-gold-400" />
                    Chef Recommends
                  </div>
                )}

                {/* NORMAL CARD VIEW */}
                {!isEditing ? (
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      {/* Name, Indian Food Standard Veg Badge, Category */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          {/* Standard Indian Veg Dot */}
                          <div
                            title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                            className={`w-4 h-4 shrink-0 flex items-center justify-center border-2 rounded p-[1.5px] ${
                              item.isVeg ? "border-emerald-500" : "border-red-500"
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-red-500"}`} />
                          </div>
                          
                          <h4 className="font-space font-bold text-lg text-[#FAF6E6] tracking-wide">
                            {item.name}
                          </h4>
                        </div>
                        
                        {/* Price */}
                        <span className="font-space font-bold text-lg text-gold-400 shrink-0">
                          {item.price}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-sans font-light text-xs text-[#F8F6F0]/75 leading-relaxed mt-2.5 mb-6">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-gold-400/5 pt-4 mt-auto">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#2D2D2D] text-[9px] font-space text-gold-400/90 font-medium tracking-widest uppercase">
                        {item.category}
                      </span>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        {/* Admin triggers */}
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => startEditing(item)}
                              title="Edit item specs"
                              type="button"
                              className="p-1 px-2 border border-gold-400/20 text-[#FAF6E6] text-[10px] font-space font-bold bg-white/5 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/50 rounded cursor-pointer flex items-center gap-1"
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id, item.name)}
                              title="Remove item"
                              type="button"
                              className="p-1 border border-red-500/20 text-red-400 bg-red-400/5 hover:bg-red-500/15 rounded cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}

                        {/* Seamless order button opening Supabase sync modal */}
                        <button
                          onClick={() => {
                            setActiveOrderItem(item);
                            setOrderCompletedSuccess(false);
                            setOrderSqlInstructions(null);
                            setOrderError("");
                            setOrderForm({
                              customerName: "",
                              customerPhone: "",
                              customerAddress: "",
                              quantity: 1,
                              notes: ""
                            });
                          }}
                          type="button"
                          className="px-4 py-1.5 bg-[#D4AF37] hover:bg-[#BCA02B] text-[#111111] font-space font-bold text-[10px] tracking-wider rounded transition-all duration-300 flex items-center gap-1 cursor-pointer font-semibold shadow-md shadow-gold-500/10"
                        >
                          Order Now
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* EDITING IN-CARD FORM */
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center mb-1 border-b border-gold-400/5 pb-1">
                      <span className="text-[10px] font-space text-gold-400 tracking-wider">Editing Mode</span>
                      <span className="font-mono text-[9px] text-[#F8F6F0]/40">ID: {item.id}</span>
                    </div>

                    {/* Admin inputs */}
                    <div className="grid grid-cols-12 gap-2">
                      <div className="col-span-9">
                        <label className="block text-[8px] uppercase tracking-wider text-[#F8F6F0]/50">Dish Name</label>
                        <input
                          type="text"
                          value={editForm.name || ""}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="w-full bg-[#111111] border border-gold-400/20 text-xs px-2 py-1.5 text-white focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <div className="col-span-3">
                        <label className="block text-[8px] uppercase tracking-wider text-[#F8F6F0]/50">Price</label>
                        <input
                          type="text"
                          value={editForm.price || ""}
                          onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                          className="w-full bg-[#111111] border border-gold-400/20 text-xs px-2 py-1.5 text-white focus:outline-none focus:border-gold-500"
                        />
                      </div>

                      <div className="col-span-12">
                        <label className="block text-[8px] uppercase tracking-wider text-[#F8F6F0]/50">Description</label>
                        <textarea
                          rows={2}
                          value={editForm.description || ""}
                          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                          className="w-full bg-[#111111] border border-gold-400/20 text-xs px-2 py-1.5 text-white focus:outline-none focus:border-gold-500 resize-none"
                        />
                      </div>

                      <div className="col-span-4">
                        <label className="block text-[8px] uppercase tracking-wider text-[#F8F6F0]/50">Category</label>
                        <select
                          value={editForm.category || "Lunch"}
                          onChange={(e) => setEditForm({ ...editForm, category: e.target.value as any })}
                          className="w-full bg-[#111111] border border-gold-400/20 text-xs p-1 text-white focus:outline-none"
                        >
                          <option value="Breakfast">Breakfast</option>
                          <option value="Lunch">Lunch</option>
                          <option value="Dinner">Dinner</option>
                          <option value="Chef Special">Chef Special</option>
                        </select>
                      </div>

                      <div className="col-span-8 flex gap-4 items-center pl-2 pt-2">
                        <label className="flex items-center gap-1.5 text-[10px] text-white cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editForm.isVeg || false}
                            onChange={(e) => setEditForm({ ...editForm, isVeg: e.target.checked })}
                            className="bg-[#1C1C1C] accent-[#D4AF37]"
                          />
                          Vegetarian
                        </label>
                        
                        <label className="flex items-center gap-1.5 text-[10px] text-white cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editForm.isPopular || false}
                            onChange={(e) => setEditForm({ ...editForm, isPopular: e.target.checked })}
                            className="bg-[#1C1C1C] accent-[#D4AF37]"
                          />
                          Popular Recommendations
                        </label>
                      </div>
                    </div>

                    <div className="flex gap-2 justify-end mt-2">
                      <button
                        onClick={cancelEditing}
                        type="button"
                        className="px-3 py-1 bg-[#2D2D2D] hover:bg-stone-750 text-[#F8F6F0]/80 text-[10px] font-space rounded cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveChanges(item.id)}
                        type="button"
                        className="px-3.5 py-1 bg-emerald-600 hover:bg-emerald-550 text-white text-[10px] font-space font-bold rounded cursor-pointer"
                      >
                        Save Today
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Order Placement / Checkout Drawer Modal */}
        {activeOrderItem && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in text-left">
            <div className="glass-panel w-full max-w-lg bg-[#1C1C1C]/95 border-gold-400/25 p-6 sm:p-8 rounded-2xl relative shadow-2xl overflow-y-auto max-h-[90vh]">
              {/* Top Gold Bar Decorator */}
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
              
              <button
                onClick={() => setActiveOrderItem(null)}
                className="absolute top-4 right-4 text-[#F8F6F0]/40 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 mb-2.5 text-[10px] font-space text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded w-max">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Supabase Secure Checkout
              </div>

              <div className="mb-6">
                <h4 className="font-serif italic text-2xl text-[#FAF6E6] mb-1">Place Food Order</h4>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-sans text-gold-400/90 font-medium">
                  <span>Selected Dish:</span>
                  <span className="text-white font-space font-bold border-b border-gold-400/20 pb-0.5">{activeOrderItem.name}</span>
                  <span className="text-[#F8F6F0]/40">({activeOrderItem.price})</span>
                </div>
              </div>

              {!orderCompletedSuccess ? (
                <form onSubmit={handleOrderSubmit} className="space-y-4 text-left">
                  {/* Customer name */}
                  <div>
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={orderForm.customerName}
                      onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                      placeholder="e.g. Vivek / Customer Name"
                      className="w-full bg-[#111111] border border-gold-400/10 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/25 transition-colors"
                    />
                  </div>

                  {/* Customer phone & Quantity */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                        Contact Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={orderForm.customerPhone}
                        onChange={(e) => setOrderForm({ ...orderForm, customerPhone: e.target.value })}
                        placeholder="e.g. 98313 88763"
                        className="w-full bg-[#111111] border border-gold-400/10 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/25 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                        Quantity Ordered *
                      </label>
                      <input
                        type="number"
                        required
                        min={1}
                        max={100}
                        value={orderForm.quantity}
                        onChange={(e) => setOrderForm({ ...orderForm, quantity: Number(e.target.value) })}
                        className="w-full bg-[#111111] border border-gold-400/10 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 transition-colors text-white font-space font-bold"
                      />
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={orderForm.customerAddress}
                      onChange={(e) => setOrderForm({ ...orderForm, customerAddress: e.target.value })}
                      placeholder="Enter full physical landmark details and shipping instructions"
                      className="w-full bg-[#111111] border border-gold-400/10 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/25 transition-colors resize-none text-white"
                    />
                  </div>

                  {/* Cooking notes */}
                  <div>
                    <label className="block text-[10px] uppercase font-space text-[#F8F6F0]/60 mb-1">
                      Special requests / Spice preferences
                    </label>
                    <input
                      type="text"
                      value={orderForm.notes}
                      onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                      placeholder="e.g. Medium spicy, separate sauce packing, etc."
                      className="w-full bg-[#111111] border border-gold-400/10 rounded-md px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold-500 placeholder-[#F8F6F0]/25 transition-colors text-white"
                    />
                  </div>

                  {/* Form validations error */}
                  {orderError && (
                    <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-red-400 text-[10px] font-space uppercase tracking-wider flex items-center gap-1.5 leading-normal">
                        <AlertTriangle className="h-4 w-4 text-red-400 shrink-0" />
                        {orderError}
                      </p>
                    </div>
                  )}

                  {/* Order setup SQL Instructions */}
                  {orderSqlInstructions && (
                    <div className="p-4 bg-amber-500/5 border border-gold-400/25 rounded-lg text-left animate-slide-in">
                      <p className="font-space font-bold text-gold-400 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sparkles className="h-4 w-4" />
                        Required SQL Setup Script
                      </p>
                      <p className="font-sans text-[10px] text-[#F8F6F0]/75 leading-normal mb-3">
                        Please paste and run this code inside your Supabase SQL Editor to create the necessary table schema:
                      </p>
                      <pre className="p-2 rounded bg-black/60 font-mono text-[9px] text-[#D4AF37] overflow-x-auto select-all cursor-pointer">
                        {orderSqlInstructions}
                      </pre>
                      <p className="font-sans text-[9px] text-[#F8F6F0]/40 mt-1.5 leading-normal">
                        Click on the block above to quickly select and copy the code.
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setActiveOrderItem(null)}
                      type="button"
                      className="flex-1 py-3 border border-gold-400/15 text-[#F8F6F0]/80 font-space text-xs tracking-wider uppercase rounded hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={orderSubmitting}
                      className="flex-1 py-3 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-[#111111] font-space font-bold text-xs tracking-wider uppercase rounded shadow-lg shadow-gold-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {orderSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-[#111111] border-t-transparent rounded-full animate-spin" />
                          RECORDING...
                        </>
                      ) : (
                        <>
                          <Coffee className="h-3.5 w-3.5" />
                          CONFIRM & SYNC
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* ORDER COMPLETED VIEW */
                <div className="py-6 text-center text-[#F8F6F0]">
                  <Check className="h-14 w-14 text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 p-2 mx-auto rounded-full mb-4 animate-bounce" />
                  <h4 className="font-space font-bold text-xl text-[#FAF6E6] mb-2">Order Confirmed!</h4>
                  <p className="font-sans text-xs text-[#F8F6F0]/70 leading-relaxed max-w-sm mx-auto mb-6">
                    Your order details have been securely synced to your cloud Supabase database. We have also opened WhatsApp to dispatch the cooking instructions directly to Chef Vivek!
                  </p>

                  <div className="space-y-4">
                    <a
                      href={handleOrderWhatsAppForward(activeOrderItem)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 bg-emerald-650 hover:bg-emerald-600 text-white font-space font-bold text-xs tracking-wider uppercase rounded flex items-center justify-center gap-1.5 shadow-md transition-colors"
                    >
                      <MessageSquare className="h-4 w-4 fill-white" />
                      Forward via WhatsApp
                    </a>

                    <button
                      onClick={() => setActiveOrderItem(null)}
                      className="w-full py-3 border border-gold-400/20 hover:border-gold-400/40 text-[10px] font-space text-gold-400 uppercase tracking-widest rounded bg-white/5 transition-all mt-4 cursor-pointer"
                    >
                      Back to Menu
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
