// Complete theoretical annotations across Units I - V and Creator's Statement
const defaultAnnotations = {
  // CREATOR'S STATEMENT
  "st-1": {
    contributor: "Project Thesis",
    text: "Treats hip-hop, R&B, and soul not merely as historical artifacts, but as active spatial archives that theorize Black survival, fugitivity, and place-making."
  },
  "st-2": {
    contributor: "Sonic Methodology",
    text: "Examines beat switches, vocal cadence, sampling, and lyrical framing alongside written scholarship from Katherine McKittrick, Christina Sharpe, Hortense Spillers, bell hooks, and Cathy Cohen."
  },
  "st-3": {
    contributor: "Cultural Impact",
    text: "Moves past passive background listening to uncover how everyday songs map resistance, domestic sanctuary, and community resilience."
  },

  // UNIT I
  "u1-1": {
    contributor: "Sharpe, Camp, McKittrick",
    text: "Kendrick Lamar’s track functions as an exercise in Christina Sharpe’s 'wake work,' living in the ongoing atmospheric aftermath of slavery while insisting on Black life and future."
  },
  "u1-1b": {
    contributor: "Sharpe & McKittrick",
    text: "Opening with Celie’s declaration from Alice Walker’s The Color Purple situates contemporary street surveillance inside a long Black feminist lineage of marginalized survival."
  },
  "u1-1c": {
    contributor: "Stephanie Camp",
    text: "Comparing destructive police presence with standing 'at the preacher’s door' reveals how plantation-era geographies of containment persist in modern urban policing."
  },
  "u1-2": {
    contributor: "Spillers, Wheatley, McKittrick",
    text: "Hortense Spillers’s 'Mama’s Baby, Papa’s Maybe' distinguishes between the body (liberated subjectivity) and the flesh (captive physical material marked and bruised by racialized violence)."
  },
  "u1-2b": {
    contributor: "Hortense Spillers",
    text: "Dramatizes the collision between external colonial classifications and the internal psychological weight of carrying imposed racial markings."
  },
  "u1-3": {
    contributor: "Jacobs & McKittrick",
    text: "McKittrick analyzes Harriet Jacobs's garret in 'The Last Place They Thought Of' as a paradoxical space where a Black woman escapes captivity by occupying the blind spot of plantation geography."
  },
  "u1-3b": {
    contributor: "Harriet Jacobs",
    text: "In Incidents in the Life of a Slave Girl, Jacobs transforms a cramped attic crawlspace from physical confinement into a vantage point for surveillance, authorship, and maternal protection."
  },
  "u1-4": {
    contributor: "Camp, Wheatley, McKittrick",
    text: "Stephanie Camp documents how enslaved women practiced everyday resistance through 'truancy,' secret gatherings, and coded communication that evaded plantation schedules and spatial perimeters."
  },
  "u1-4b": {
    contributor: "Fugitive Epistemology",
    text: "Uses Five-Percent Nation numerology and elliptical metaphors to create a sonic veil that remains illegible to outside surveillance."
  },

  // UNIT II
  "u2-1": {
    contributor: "McKittrick (“On Plantations, Prisons...”)",
    text: "McKittrick argues that racialized containment does not disappear as Black people move north or into cities; instead, geography adapts to re-enclose Black labor and mobility."
  },
  "u2-2": {
    contributor: "Jacobs (Ch. 29) & Douglass (Ch. 11)",
    text: "In Jacobs’s 'Preparations for Escape,' fleeing requires a massive mental shift away from the master-slave relationship before a single physical step can succeed."
  },
  "u2-2b": {
    contributor: "Decolonial Rupture",
    text: "Frames leaving not as running away in weakness, but as reclaiming moral, spatial autonomy, and sovereignty."
  },
  "u2-3": {
    contributor: "Jacobs (Ch. 30) & Douglass (Ch. 11)",
    text: "Both Jacobs and Douglass emphasize how arriving in the North brings profound disorientation—where poverty, fear of capture, and alienation replace simple triumph."
  },
  "u2-3b": {
    contributor: "Upward Mobility & Disorientation",
    text: "Examines how crossing class and geographic lines into Beverly Hills leaves the traveler suspended between worlds."
  },
  "u2-4": {
    contributor: "Victor H. Green & McKittrick",
    text: "The Greenbook functioned as a counter-map of the United States, guiding Black travelers through hostile landscapes by identifying safe harbors, hospitality, and paths of survival."
  },
  "u2-4b": {
    contributor: "Counter-Cartography",
    text: "Merges Atlanta with 'Aliens' to claim an extraterrestrial vantage point where Blackness in the South is sovereign and self-mapped."
  },

  // UNIT III
  "u3-1": {
    contributor: "bell hooks & Soul Food",
    text: "bell hooks defines homeplace as the historically subversive space Black women constructed where Black people could be affirmed, healed, and restored hidden away from white supremacist dehumanization."
  },
  "u3-2": {
    contributor: "hooks & Psyche Williams-Forson",
    text: "Echoes Psyche Williams-Forson’s Building Houses Out of Chicken Legs, demonstrating how Black women convert undervalued domestic and reproductive labor into material and spiritual self-determination."
  },
  "u3-2b": {
    contributor: "Sovereign Homeplace",
    text: "Rejects the commercial commodification of her body by naming her son Zion—turning motherhood and domestic life into a sanctuary."
  },
  "u3-3": {
    contributor: "Tao Leigh Goffe & hooks",
    text: "In 'Kitchen Marronage,' Tao Leigh Goffe shows how sensory practices, recipes, and domestic rituals preserve diasporic memory and create spaces of autonomy."
  },
  "u3-3b": {
    contributor: "Interior Refuge",
    text: "Constructs an emotional sanctuary where fleeting seasonal memories and private tenderness resist erasure."
  },
  "u3-4": {
    contributor: "hooks & Soul Food",
    text: "Reminds us that intimate domestic spaces can never be fully sealed off from external stress."
  },
  "u3-4b": {
    contributor: "Vigilance & Vulnerability",
    text: "Captures paranoia, surveillance, and emotional guardedness infiltrating domestic romance, showing that homeplace requires constant vigilance and vulnerability."
  },

  // UNIT IV
  "u4-1": {
    contributor: "June Jordan & Margaret Marietta Ramírez",
    text: "In 'Letter to R. Buckminster Fuller,' June Jordan argues that urban architecture and city planning are never neutral—they either sustain human dignity or engineer racialized confinement."
  },
  "u4-1c": {
    contributor: "Margaret Marietta Ramírez",
    text: "Aligns with 'The Elusive Inclusive,' revealing how upscale commercial spaces welcome Black dollars while policing Black presence alongside the prison-industrial complex."
  },
  "u4-2": {
    contributor: "Ashanté Reese & Hawthorne",
    text: "Ashanté Reese shifts urban analysis away from deficit-based 'food desert' labels toward self-reliance, showing how Black residents navigate structural disenfranchisement by building networks of care."
  },
  "u4-3": {
    contributor: "Ramírez & Reese",
    text: "Interrogates what Margaret Marietta Ramírez identifies as the conditional, superficial 'inclusion' of racialized urban and gentrified commercial markets."
  },
  "u4-3b": {
    contributor: "Satire of Consumption",
    text: "Flaunts casual ease in white-dominated or gentrified spaces where Black men are routinely scrutinized."
  },
  "u4-4": {
    contributor: "Camilla Hawthorne & Do the Right Thing",
    text: "Camilla Hawthorne argues that Black communities actively produce space through embodied solidarity and political struggle, echoing Spike Lee’s Do the Right Thing."
  },
  "u4-4b": {
    contributor: "Embodied Presence",
    text: "Captures a neighborhood charged with state tension yet transformed through collective movement and sound into an uncontainable site of Black presence."
  },

  // UNIT V
  "u5-1": {
    contributor: "Kemi Adeyemi & Cathy Cohen",
    text: "In Feels Right, Kemi Adeyemi analyzes how Black queer life and desire are negotiated in real time through mood, rhythm, and subtle spatial proximity."
  },
  "u5-2": {
    contributor: "Cathy Cohen (“Punks, Bulldaggers...”)",
    text: "Cathy Cohen critiques how respectability politics divide Black communities by policing gender, sexuality, and public behavior to win mainstream approval."
  },
  "u5-3": {
    contributor: "Cohen & Adeyemi",
    text: "Illuminates Cohen’s critique of heteronormative and respectability standards by claiming space for those pushed to the margins of 'acceptable' Black femininity."
  },
  "u5-3b": {
    contributor: "Refusing Respectability",
    text: "Refuses to hide messy emotions, insecurity, or unconventional desires behind society's polished expectations."
  },
  "u5-4": {
    contributor: "Kemi Adeyemi (Feels Right)",
    text: "Adeyemi emphasizes how social atmospheres—clubs, bedrooms, and late-night gatherings—are shaped by unspoken rules of vulnerability and self-protection."
  }
};

const unitId = document.body.getAttribute("data-unit") || "unit1";
const storageKeyNotes = `idpAnnotations_${unitId}`;
const storageKeyHTML = `idpLyricsHTML_${unitId}`;

let annotations = JSON.parse(localStorage.getItem(storageKeyNotes)) || { ...defaultAnnotations };
let pendingSelectionRange = null;

const lyricsBody = document.getElementById("lyrics-body");
const selectedQuote = document.getElementById("selected-quote");
const annotationContent = document.getElementById("annotation-content");
const contributorBadge = document.getElementById("contributor-badge");
const editorBox = document.getElementById("editor-box");
const newAnnotationText = document.getElementById("new-annotation-text");
const saveBtn = document.getElementById("save-annotation-btn");
const cancelBtn = document.getElementById("cancel-annotation-btn");
const resetBtn = document.getElementById("reset-btn");

// Restore custom user highlights for this specific page
const savedLyricsHTML = localStorage.getItem(storageKeyHTML);
if (savedLyricsHTML) {
  lyricsBody.innerHTML = savedLyricsHTML;
}

function showAnnotation(id, quoteText) {
  const data = annotations[id];
  if (!data) return;

  document.querySelectorAll(".annotated").forEach(el => el.classList.remove("active"));
  const activeSpan = document.querySelector(`.annotated[data-id="${id}"]`);
  if (activeSpan) activeSpan.classList.add("active");

  editorBox.classList.add("hidden");
  annotationContent.classList.remove("hidden");

  selectedQuote.textContent = quoteText.trim();
  annotationContent.innerHTML = `<p>${data.text}</p>`;
  contributorBadge.textContent = data.contributor;
}

// Click existing annotated lines
lyricsBody.addEventListener("click", (e) => {
  if (e.target.classList.contains("annotated")) {
    const id = e.target.getAttribute("data-id");
    showAnnotation(id, e.target.textContent);
  }
});

// Select unannotated text to add a custom note
lyricsBody.addEventListener("mouseup", () => {
  const selection = window.getSelection();
  const text = selection.toString().trim();

  if (text.length > 2 && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    if (range.commonAncestorContainer.parentElement.classList.contains("annotated")) {
      return;
    }

    pendingSelectionRange = range;
    selectedQuote.textContent = `"${text}"`;
    contributorBadge.textContent = "New Note";
    annotationContent.classList.add("hidden");
    editorBox.classList.remove("hidden");
    newAnnotationText.value = "";
    newAnnotationText.focus();
  }
});

saveBtn.addEventListener("click", () => {
  const noteText = newAnnotationText.value.trim();
  if (!noteText || !pendingSelectionRange) return;

  const newId = `${unitId}-${Date.now()}`;
  const span = document.createElement("span");
  span.className = "annotated active";
  span.setAttribute("data-id", newId);

  try {
    pendingSelectionRange.surroundContents(span);
  } catch (err) {
    alert("Please highlight text within a single paragraph without crossing line breaks.");
    return;
  }

  annotations[newId] = {
    contributor: "Reader Note",
    text: noteText
  };

  localStorage.setItem(storageKeyNotes, JSON.stringify(annotations));
  localStorage.setItem(storageKeyHTML, lyricsBody.innerHTML);

  window.getSelection().removeAllRanges();
  pendingSelectionRange = null;
  showAnnotation(newId, span.textContent);
});

cancelBtn.addEventListener("click", () => {
  editorBox.classList.add("hidden");
  annotationContent.classList.remove("hidden");
  window.getSelection().removeAllRanges();
});

resetBtn.addEventListener("click", () => {
  localStorage.removeItem(storageKeyNotes);
  localStorage.removeItem(storageKeyHTML);
  location.reload();
});