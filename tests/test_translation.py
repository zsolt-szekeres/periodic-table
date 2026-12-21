"""Every text the page asks for in Hungarian has a translation."""

# the same in both languages, or not a text
SAME = {'HCP', 'BCC', 'FCC', 'DHCP'}


def test_no_text_is_left_in_english(open_page):
    page = open_page('#hydrogen&view=cat&level=advanced', 'hu')
    page.evaluate('''async()=>{
      const all=f=>TEST.E.forEach(e=>{document.querySelector(`.tile[data-z="${e.z}"]`).click();f&&f()}),tips=()=>document.querySelectorAll('[data-x]').forEach(b=>b.dispatchEvent(new PointerEvent('pointerenter')));
      for(const t of['ground','orbitals','excited','calc']){document.querySelector('[data-m=spin]').click();all(()=>document.getElementById('qn'+t)?.click());if(t==='orbitals')await new Promise(r=>setTimeout(r,1500))}
      for(const b of document.querySelectorAll('#modes button[data-m]')){b.click();if(['iso','photo','state','ox','haz'].includes(b.dataset.m))all(tips)}
      document.querySelector('[data-m=iso]').click();document.querySelector('[data-iso="1"]').click();
      for(const l of'1234'){document.querySelector(`[data-lv="${l}"]`).click();all()}
    }''')
    page.evaluate("(()=>{const q=document.getElementById('q');q.value='zzz';q.dispatchEvent(new Event('input',{bubbles:true}))})()")
    credits = set(page.evaluate('Object.values(window.PHOTOS).flat().flatMap(p=>[p.by,p.lic])'))
    missing = {m for m in page.evaluate('[...(window.MISSING||[])]') if not m[:1].isdigit()} - credits - SAME
    assert not missing
