/* Simple demo badge application modal (no extra CSS) */

function ensureApplyDialog() {
  if (document.getElementById("apply-dialog")) return;

  const dialog = document.createElement("dialog");
  dialog.id = "apply-dialog";
  dialog.className = "badge-dialog";
  dialog.setAttribute("aria-label", "استمارة التقديم على الشارة");

  dialog.innerHTML = `
    <div class="badge-dialog__panel">
      <button type="button" class="badge-dialog__close" id="apply-close" aria-label="إغلاق">✕</button>
      <h3 class="badge-dialog__title" id="apply-modal-title">تقديم على شارة</h3>
      <form id="badge-apply-form">
        <p><label>الاسم ثلاثي<br><input type="text" name="fullName" required></label></p>
        <p>
          <label>المرحلة<br>
            <select name="stage" required>
              <option value="">اختر المرحلة</option>
              <option value="أشبال">أشبال</option>
              <option value="كشاف">كشاف</option>
              <option value="جوالة">جوالة</option>
            </select>
          </label>
        </p>
        <p><label>رقم التليفون<br><input type="tel" name="phone" required></label></p>
        <p><label>رقم تليفون ولي الأمر<br><input type="tel" name="parentPhone" required></label></p>
        <p><label>أب الاعتراف<br><input type="text" name="confessor" required></label></p>
        <p><label>اسم الفريق<br><input type="text" name="teamName" required></label></p>
        <p><label>اسم القائد المسؤول عن الفريق<br><input type="text" name="teamLeader" required></label></p>
        <p><label>اسم الشارة المقدم عليها<br><input type="text" name="badgeName" readonly required></label></p>
        <p><button type="submit" class="btn">إرسال التقديم</button></p>
        <p id="apply-status" role="status"></p>
      </form>
    </div>
  `;

  document.body.appendChild(dialog);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("#apply-close")) {
      dialog.close();
    }
  });

  document.getElementById("badge-apply-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const badgeName = event.target.elements.badgeName.value;
    document.getElementById("apply-status").textContent =
      `تم استلام النموذج تجريبيًا لشارة "${badgeName}" (عرض توضيحي فقط).`;
  });
}

function openApplyModal(badgeName) {
  ensureApplyDialog();
  const dialog = document.getElementById("apply-dialog");
  const form = document.getElementById("badge-apply-form");
  document.getElementById("apply-modal-title").textContent = `تقديم على شارة: ${badgeName}`;
  document.getElementById("apply-status").textContent = "";
  form.elements.badgeName.value = badgeName;
  dialog.showModal();
}

function initBadgeApply() {
  ensureApplyDialog();
  document.getElementById("groups").addEventListener("click", (event) => {
    const btn = event.target.closest(".badge-apply-btn");
    if (!btn) return;
    openApplyModal(btn.dataset.badgeName || "");
  });
}