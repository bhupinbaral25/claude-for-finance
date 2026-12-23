---
search:
  exclude: true
---

# Practice form

!!! warning "Practice page"

    Everything here is made up. No company, notice or amount is real. Nothing you type here is sent or saved.

<form class="pf" data-practice-form onsubmit="return false">
<label>Client code <input type="text" name="code" autocomplete="off"></label>
<label>Month <input type="text" name="month" placeholder="2083-09" autocomplete="off"></label>
<label>Document <select name="document"><option value="">Choose one</option><option>Bank statement</option><option>Purchase bills</option><option>Stock list</option></select></label>
<label>Amount <input type="text" name="amount" inputmode="numeric" autocomplete="off"></label>
<label>Reply date <input type="text" name="reply" autocomplete="off"></label>
<label>Note <textarea name="note" rows="3"></textarea></label>
<button type="button" class="md-button md-button--primary">Submit request</button>
<p role="status" class="pf-out"></p>
</form>

The button only shows a message on this page. To clear the form, reload the page.

Back to [Practice pages](index.md).
