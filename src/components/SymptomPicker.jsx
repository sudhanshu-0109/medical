import React, { useState, useMemo } from 'react';
import { SYMPTOM_CATEGORIES } from '../utils';

function SymptomPicker({ value, onChange, placeholder }) {
    const [search, setSearch] = useState('');
    const [customInput, setCustomInput] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    // Parse current selected symptoms (comma-separated string)
    const selected = useMemo(() => {
        if (!value) return [];
        return value.split(',').map(s => s.trim()).filter(Boolean);
    }, [value]);

    const toggleSymptom = (symptom) => {
        let newSelected;
        if (selected.includes(symptom)) {
            newSelected = selected.filter(s => s !== symptom);
        } else {
            newSelected = [...selected, symptom];
        }
        onChange(newSelected.join(', '));
    };

    const addCustom = () => {
        const trimmed = customInput.trim();
        if (trimmed && !selected.includes(trimmed)) {
            const newSelected = [...selected, trimmed];
            onChange(newSelected.join(', '));
            setCustomInput('');
        }
    };

    const removeSelected = (symptom) => {
        const newSelected = selected.filter(s => s !== symptom);
        onChange(newSelected.join(', '));
    };

    const filteredCategories = useMemo(() => {
        const cats = activeCategory === 'all'
            ? SYMPTOM_CATEGORIES
            : SYMPTOM_CATEGORIES.filter(c => c.category === activeCategory);

        if (!search.trim()) return cats;
        return cats.map(cat => ({
            ...cat,
            symptoms: cat.symptoms.filter(s => s.toLowerCase().includes(search.toLowerCase()))
        })).filter(cat => cat.symptoms.length > 0);
    }, [search, activeCategory]);

    return (
        <div className="symptom-picker">
            {/* Selected chips */}
            {selected.length > 0 && (
                <div className="symptom-selected-display">
                    <div className="selected-label">Selected Symptoms:</div>
                    <div className="selected-chips">
                        {selected.map(s => (
                            <span key={s} className="selected-chip">
                                {s}
                                <button type="button" onClick={() => removeSelected(s)} className="chip-remove">×</button>
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Search bar */}
            <div className="symptom-search-bar">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search symptoms..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="symptom-search-input"
                />
                {search && (
                    <button type="button" onClick={() => setSearch('')} className="clear-search">×</button>
                )}
            </div>

            {/* Category pills */}
            <div className="category-pills">
                <button
                    type="button"
                    className={`cat-pill ${activeCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveCategory('all')}
                >
                    🏥 All
                </button>
                {SYMPTOM_CATEGORIES.map(cat => (
                    <button
                        key={cat.category}
                        type="button"
                        className={`cat-pill ${activeCategory === cat.category ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat.category)}
                    >
                        {cat.icon} {cat.category}
                    </button>
                ))}
            </div>

            {/* Symptom grid */}
            <div className="symptom-grid-scroll">
                {filteredCategories.length === 0 ? (
                    <div className="symptom-no-results">No symptoms found. Try a different search.</div>
                ) : (
                    filteredCategories.map(cat => (
                        <div key={cat.category} className="symptom-category-block">
                            <div className="symptom-cat-title">{cat.icon} {cat.category}</div>
                            <div className="symptom-chip-row">
                                {cat.symptoms.map(symptom => (
                                    <button
                                        key={symptom}
                                        type="button"
                                        onClick={() => toggleSymptom(symptom)}
                                        className={`symptom-chip ${selected.includes(symptom) ? 'selected' : ''}`}
                                    >
                                        {selected.includes(symptom) && <span className="chip-tick">✓ </span>}
                                        {symptom}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Custom symptom entry */}
            <div className="custom-symptom-row">
                <input
                    type="text"
                    placeholder="Add custom symptom..."
                    value={customInput}
                    onChange={e => setCustomInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCustom(); } }}
                    className="custom-symptom-input"
                />
                <button type="button" onClick={addCustom} className="btn btn-secondary add-custom-btn">
                    + Add
                </button>
            </div>

            {selected.length === 0 && (
                <p className="symptom-hint">{placeholder || 'Click on symptoms above to select them'}</p>
            )}
        </div>
    );
}

export default SymptomPicker;
