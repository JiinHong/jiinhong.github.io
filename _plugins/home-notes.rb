# Chirpy 6 builds these lists directly from posts. Keep the theme's list layouts
# and insert the corresponding notes section before each list.
Jekyll::Hooks.register :site, :post_read do |site|
  {
    'home' => "{% if paginator.page == 1 %}{% include home-notes.html %}{% endif %}\n",
    'categories' => "{% include category-notes.html %}\n"
  }.each do |name, intro|
    layout = site.layouts[name]
    next if layout.nil? || layout.content.start_with?(intro)

    layout.content = intro + layout.content
  end
end
