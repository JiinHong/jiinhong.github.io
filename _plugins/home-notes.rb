# Chirpy 6 renders its post list without the contents of index.html.
# Insert the notes above the list while keeping the theme's pagination intact.
Jekyll::Hooks.register :site, :post_read do |site|
  home = site.layouts['home']
  next unless home

  intro = "{% if paginator.page == 1 %}{% include home-notes.html %}{% endif %}\n"
  home.content = intro + home.content unless home.content.start_with?(intro)
end
