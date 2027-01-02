E={1:[("with hardly any money,\n","with hardly any money.\n")],
2:[("She's called Mary.","A baby who lives. She's called Mary.")],
3:[("It belongs to the Emperor, Charles the Fifth.\nThe Emperor's. And his aunt's called Catherine.","It belongs to the Emperor, Charles the Fifth.\nAnd who's the Emperor's aunt?\n[beat] Catherine."),("She swears that nothing ever happened.\nShe swears","She swears"),("And she gets up, walks","And the queen gets up, walks"),("guess where they ended up","guess where his letters ended up"),("That short little marriage. She","That short little marriage.\nShe")],
4:[("Anne's lost at least","[beat] And there's still no boy.\nAnne's lost at least")],
5:[("And the king of England writes off to Calais, for quails, because she's craving them.\nSo the king of England writes off to Calais for quails.","And she's craving quails.\n[funny] So the king of England has some sent over, from Calais. Fat ones.")],
6:[("When the archbishop goes","And then a note turns up, to a man at court, in her own handwriting.\n@f Yours, as long as life endures.\n[beat] When the archbishop goes"),("ignoring. Afterwards, Henry","ignoring.\nAfterwards, Henry")],
7:[("[beat] And then the king asks.","[beat] And then the king asks.\n[slow] And nobody says no to Henry anymore."),("It's the whole happy family.","It's the whole happy family.\nThere's Henry, there's Edward, and there's his wife."),("She's the first queen","[beat] And she's clever.\nShe's the first queen"),("And his face changes","And once she's gone, Henry's furious")],
8:[("[beat] His cousin, Lady Jane Grey, gets nine days. And","[beat] He leaves it all to a cousin, Lady Jane Grey. She gets nine days.\nAnd")]}
for c,l in E.items():
    t=open(f'ch{c}/script.txt').read()
    for a,b in l:
        assert a in t,(c,a); t=t.replace(a,b,1)
    open(f'ch{c}/script.txt','w').write(t)
