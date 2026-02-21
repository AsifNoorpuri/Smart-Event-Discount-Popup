
import React, { useState } from 'react';
import { PluginSettings } from '../types';
import { X, Copy, Download, Loader2, Info } from 'lucide-react';
import JSZip from 'jszip';
import saveAs from 'file-saver';

interface CodeExportProps {
  settings: PluginSettings;
  isOpen: boolean;
  onClose: () => void;
}

const CodeExport: React.FC<CodeExportProps> = ({ settings, isOpen, onClose }) => {
  const [isZipping, setIsZipping] = useState(false);

  if (!isOpen) return null;

  const safeStr = (str: string) => str.replace(/'/g, "\\'");

  // 1. PHP Plugin File Content
  const phpContent = `<?php
/**
 * Plugin Name: Smart Event Discount Popup
 * Description: High-converting popup by Asif Noorpuri. Fully customizable.
 * Version: 2.2.0
 * Author: Asif Noorpuri
 */

if (!defined('ABSPATH')) exit;

class SmartDiscountPopup {
    private $options;
    private $defaults;

    public function __construct() {
        $this->defaults = [
            'enabled' => '${settings.enabled ? '1' : '0'}',
            'event_name' => '${safeStr(settings.eventName)}',
            'layout' => '${settings.layout}',
            'font_family' => '${settings.fontFamily}',
            'headline' => '${safeStr(settings.headline)}',
            'description' => '${safeStr(settings.description)}',
            'discount_percentage' => '${settings.discountPercentage}',
            'coupon_code' => '${safeStr(settings.couponCode)}',
            'button_text' => '${safeStr(settings.buttonText)}',
            'disclaimer' => '${safeStr(settings.disclaimer)}',
            'image_url' => '${settings.imageUrl}',
            'start_date' => '${settings.startDate}',
            'end_date' => '${settings.endDate}',
            'show_on_pages' => '${settings.showOnPages}',
            'delay' => '${settings.delay}',
            'exit_intent' => '${settings.exitIntent ? '1' : '0'}',
            'once_per_session' => '${settings.showOncePerSession ? '1' : '0'}',
            'bg_color' => '${settings.backgroundColor}',
            'text_color' => '${settings.textColor}',
            'accent_color' => '${settings.accentColor}',
            'border_radius' => '${settings.borderRadius}',
            'glass_effect' => '${settings.glassEffect ? '1' : '0'}',
            'show_confetti' => '${settings.showConfetti ? '1' : '0'}',
            'animation' => '${settings.animation}'
        ];

        $this->options = wp_parse_args(get_option('sdp_settings', []), $this->defaults);

        add_action('wp_enqueue_scripts', [$this, 'enqueue_assets']);
        add_action('wp_footer', [$this, 'render_popup']);
        add_action('admin_menu', [$this, 'add_admin_menu']);
        add_action('admin_init', [$this, 'register_settings']);
    }

    public function add_admin_menu() {
        add_menu_page(
            'Smart Popup', 
            'Smart Popup', 
            'manage_options', 
            'smart-discount-popup', 
            [$this, 'admin_page_html'],
            'dashicons-megaphone',
            99
        );
    }

    public function register_settings() {
        register_setting('sdp_settings_group', 'sdp_settings');
    }

    public function admin_page_html() {
        if (!current_user_can('manage_options')) return;
        $ops = $this->options;
        ?>
        <div class="wrap">
            <h1>Smart Event Popup Settings</h1>
            <p>Configure your popup design and behavior. Test it by visiting your site with <code>?sdp_test=1</code>.</p>
            
            <form action="options.php" method="post">
                <?php settings_fields('sdp_settings_group'); ?>
                
                <table class="form-table">
                    <!-- General Settings -->
                    <tr>
                        <th scope="row">Enable Popup</th>
                        <td>
                            <input type="checkbox" name="sdp_settings[enabled]" value="1" <?php checked('1', $ops['enabled']); ?>>
                        </td>
                    </tr>
                    <tr>
                         <th scope="row">Layout</th>
                         <td>
                             <select name="sdp_settings[layout]">
                                 <option value="split" <?php selected('split', $ops['layout']); ?>>Split (Image Left)</option>
                                 <option value="hero" <?php selected('hero', $ops['layout']); ?>>Hero (Image Top)</option>
                                 <option value="simple" <?php selected('simple', $ops['layout']); ?>>Minimal (No Image)</option>
                                 <option value="banner" <?php selected('banner', $ops['layout']); ?>>Banner (Bottom Bar)</option>
                             </select>
                         </td>
                    </tr>
                    <tr>
                         <th scope="row">Font Family</th>
                         <td>
                             <select name="sdp_settings[font_family]">
                                 <option value="Inter" <?php selected('Inter', $ops['font_family']); ?>>Inter (Modern)</option>
                                 <option value="Playfair Display" <?php selected('Playfair Display', $ops['font_family']); ?>>Playfair (Elegant)</option>
                                 <option value="Montserrat" <?php selected('Montserrat', $ops['font_family']); ?>>Montserrat (Bold)</option>
                                 <option value="Lato" <?php selected('Lato', $ops['font_family']); ?>>Lato (Clean)</option>
                             </select>
                         </td>
                    </tr>
                    <tr>
                        <th scope="row">Event Name</th>
                        <td><input type="text" name="sdp_settings[event_name]" value="<?php echo esc_attr($ops['event_name']); ?>" class="regular-text"></td>
                    </tr>
                    <tr>
                        <th scope="row">Headline</th>
                        <td><input type="text" name="sdp_settings[headline]" value="<?php echo esc_attr($ops['headline']); ?>" class="large-text"></td>
                    </tr>
                    <tr>
                        <th scope="row">Description</th>
                        <td><textarea name="sdp_settings[description]" class="large-text" rows="3"><?php echo esc_textarea($ops['description']); ?></textarea></td>
                    </tr>
                     <tr>
                        <th scope="row">Discount %</th>
                        <td><input type="number" name="sdp_settings[discount_percentage]" value="<?php echo esc_attr($ops['discount_percentage']); ?>" class="small-text"></td>
                    </tr>
                    <tr>
                        <th scope="row">Coupon Code</th>
                        <td><input type="text" name="sdp_settings[coupon_code]" value="<?php echo esc_attr($ops['coupon_code']); ?>" class="regular-text"></td>
                    </tr>
                    <tr>
                        <th scope="row">Button Text</th>
                        <td><input type="text" name="sdp_settings[button_text]" value="<?php echo esc_attr($ops['button_text']); ?>" class="regular-text"></td>
                    </tr>
                    <tr>
                        <th scope="row">Image URL</th>
                        <td><input type="url" name="sdp_settings[image_url]" value="<?php echo esc_attr($ops['image_url']); ?>" class="large-text"></td>
                    </tr>
                    
                    <!-- Styles -->
                    <tr>
                        <th scope="row">Background Color</th>
                        <td><input type="color" name="sdp_settings[bg_color]" value="<?php echo esc_attr($ops['bg_color']); ?>"></td>
                    </tr>
                    <tr>
                        <th scope="row">Text Color</th>
                        <td><input type="color" name="sdp_settings[text_color]" value="<?php echo esc_attr($ops['text_color']); ?>"></td>
                    </tr>
                    <tr>
                        <th scope="row">Accent Color</th>
                        <td><input type="color" name="sdp_settings[accent_color]" value="<?php echo esc_attr($ops['accent_color']); ?>"></td>
                    </tr>
                    <tr>
                        <th scope="row">Border Radius</th>
                        <td><input type="number" name="sdp_settings[border_radius]" value="<?php echo esc_attr($ops['border_radius']); ?>" class="small-text"> px</td>
                    </tr>

                    <!-- Rules -->
                    <tr>
                        <th scope="row">Start/End Date</th>
                        <td>
                           <input type="date" name="sdp_settings[start_date]" value="<?php echo esc_attr($ops['start_date']); ?>"> to
                           <input type="date" name="sdp_settings[end_date]" value="<?php echo esc_attr($ops['end_date']); ?>">
                        </td>
                    </tr>
                </table>
                
                <?php submit_button(); ?>
            </form>
            <div style="margin-top:20px; text-align:right; color:#888; font-size:12px;">
                Plugin Created by <strong>Asif Noorpuri</strong>
            </div>
        </div>
        <?php
    }

    public function enqueue_assets() {
        if (!$this->should_show() && !isset($_GET['sdp_test'])) return;
        
        $ops = $this->options;

        // Enqueue Google Fonts
        $font_url = 'https://fonts.googleapis.com/css2?family=' . urlencode($ops['font_family']) . ':wght@400;600;700&display=swap';
        wp_enqueue_style('sdp-fonts', $font_url);
        
        wp_enqueue_style('sdp-style', plugins_url('assets/css/style.css', __FILE__));
        
        $custom_css = "
            :root {
                --sdp-bg: " . esc_attr($ops['bg_color']) . ";
                --sdp-text: " . esc_attr($ops['text_color']) . ";
                --sdp-accent: " . esc_attr($ops['accent_color']) . ";
                --sdp-radius: " . esc_attr($ops['border_radius']) . "px;
                --sdp-font: '" . esc_attr($ops['font_family']) . "', sans-serif;
            }
        ";
        if (isset($ops['glass_effect']) && $ops['glass_effect'] == '1') {
             $custom_css .= ".sdp-popup { backdrop-filter: blur(12px); background-color: " . esc_attr($ops['bg_color']) . "E6 !important; }";
        }
        
        wp_add_inline_style('sdp-style', $custom_css);
        wp_enqueue_script('sdp-script', plugins_url('assets/js/script.js', __FILE__), [], '2.2', true);
        
        wp_localize_script('sdp-script', 'SDPSettings', [
            'delay' => intval($ops['delay']) * 1000,
            'exitIntent' => ($ops['exit_intent'] == '1'),
            'oncePerSession' => ($ops['once_per_session'] == '1'),
            'cookieName' => 'sdp_popup_' . sanitize_title($ops['event_name']),
            'isTestMode' => isset($_GET['sdp_test'])
        ]);
    }

    private function should_show() {
        if (isset($_GET['sdp_test'])) return true;
        $ops = $this->options;
        if (!isset($ops['enabled']) || $ops['enabled'] != '1') return false;
        $now = current_time('Y-m-d');
        if ($now < $ops['start_date'] || $now > $ops['end_date']) return false;
        
        $page = $ops['show_on_pages'];
        if ($page === 'home' && !is_front_page()) return false;
        if ($page === 'cart_checkout' && !(function_exists('is_cart') && (is_cart() || is_checkout()))) return false;
        if ($page === 'woo_products' && function_exists('is_product') && !is_product()) return false;

        return true;
    }

    public function render_popup() {
        if (!$this->should_show()) return;
        $ops = $this->options;
        include plugin_dir_path(__FILE__) . 'includes/frontend-display.php';
    }
}

new SmartDiscountPopup();
`;

  // 2. CSS Content
  const cssContent = `
:root {
    --sdp-bg: #fff;
    --sdp-text: #333;
    --sdp-accent: #000;
    --sdp-radius: 8px;
    --sdp-font: sans-serif;
}

#sdp-overlay {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.6);
    z-index: 999999;
    display: none;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s ease;
    backdrop-filter: blur(2px);
}
#sdp-overlay.is-visible { display: flex; opacity: 1; }

.sdp-popup {
    background-color: var(--sdp-bg);
    color: var(--sdp-text);
    border-radius: var(--sdp-radius);
    width: 90%;
    max-width: 800px;
    display: flex;
    overflow: hidden;
    position: relative;
    box-shadow: 0 25px 50px -12px rgba(0,0,0,0.3);
    font-family: var(--sdp-font);
    transform: scale(0.95);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
#sdp-overlay.is-visible .sdp-popup { transform: scale(1); }

/* Layouts */
.sdp-popup.layout-split { flex-direction: row; }
.sdp-popup.layout-hero { flex-direction: column; max-width: 500px; }
.sdp-popup.layout-simple { flex-direction: column; max-width: 500px; text-align: center; }

/* Banner Layout */
.layout-banner .sdp-popup {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100% !important;
    max-width: 100% !important;
    border-radius: 0 !important;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 15px 40px;
    transform: translateY(100%);
}
#sdp-overlay.is-visible .sdp-popup.layout-banner { transform: translateY(0); }
/* Banner removes overlay background */
#sdp-overlay:has(.layout-banner) { background: transparent; pointer-events: none; }
#sdp-overlay:has(.layout-banner) .sdp-popup { pointer-events: auto; }

/* Image Side */
.sdp-image-wrap { position: relative; overflow: hidden; }
.layout-split .sdp-image-wrap { width: 45%; min-height: 300px; }
.layout-hero .sdp-image-wrap { width: 100%; height: 220px; }
.layout-simple .sdp-image-wrap, .layout-banner .sdp-image-wrap { display: none; }

.sdp-image { width: 100%; height: 100%; object-fit: cover; }

/* Content Side */
.sdp-content { padding: 40px; display: flex; flex-direction: column; justify-content: center; position: relative; }
.layout-split .sdp-content { width: 55%; }
.layout-hero .sdp-content { width: 100%; }
.layout-banner .sdp-content { width: 100%; flex-direction: row; align-items: center; justify-content: space-between; padding: 0; }

/* Elements */
.sdp-close {
    position: absolute;
    top: 15px; right: 15px;
    width: 32px; height: 32px;
    border-radius: 50%;
    background: rgba(0,0,0,0.05);
    border: none;
    cursor: pointer;
    font-size: 20px;
    line-height: 1;
    color: inherit;
    z-index: 10;
    display: flex; align-items: center; justify-content: center;
}
.layout-banner .sdp-close { top: 10px; right: 10px; width: 24px; height: 24px; font-size: 16px; }
.sdp-close:hover { background: rgba(0,0,0,0.1); }

.sdp-headline { margin: 0 0 10px; font-size: 1.75rem; font-weight: 700; line-height: 1.2; }
.layout-banner .sdp-headline { font-size: 1.1rem; margin: 0; }

.sdp-desc { margin: 0 0 24px; font-size: 0.95rem; opacity: 0.8; line-height: 1.5; }
.layout-banner .sdp-desc { margin: 0; font-size: 0.9rem; display: inline-block; margin-left: 10px; }

.sdp-coupon-wrapper {
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    background: rgba(0,0,0,0.03);
    border: 1px solid rgba(0,0,0,0.08);
    border-radius: 8px;
    padding: 0 12px;
}
.layout-banner .sdp-coupon-wrapper { margin: 0; padding: 0 8px; height: 36px; }

.sdp-code { flex: 1; font-family: monospace; font-size: 1.2rem; font-weight: bold; padding: 12px 0; }
.layout-banner .sdp-code { font-size: 0.9rem; padding: 0; }

.sdp-copy { background: none; border: none; cursor: pointer; opacity: 0.6; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; }
.layout-banner .sdp-copy { display: none; }

.sdp-btn {
    background-color: var(--sdp-accent);
    color: #fff;
    padding: 16px;
    border-radius: 8px;
    text-decoration: none;
    display: block;
    width: 100%;
    font-weight: 700;
    text-align: center;
    transition: transform 0.2s, filter 0.2s;
    border: none;
}
.layout-banner .sdp-btn { width: auto; padding: 8px 20px; font-size: 0.9rem; margin-left: 15px; }
.sdp-btn:hover { filter: brightness(110%); transform: translateY(-1px); color: #fff; }

@media (max-width: 768px) {
    .sdp-popup.layout-split { flex-direction: column; }
    .layout-split .sdp-image-wrap { width: 100%; height: 200px; min-height: auto; }
    .layout-split .sdp-content { width: 100%; padding: 25px; }
    
    .layout-banner .sdp-popup { flex-direction: column; align-items: flex-start; padding: 20px; }
    .layout-banner .sdp-content { flex-direction: column; align-items: flex-start; gap: 10px; }
    .layout-banner .sdp-desc { margin-left: 0; display: block; margin-top: 5px; }
    .layout-banner .sdp-btn { margin-left: 0; width: 100%; margin-top: 10px; }
}

/* Confetti */
.sdp-confetti { position: absolute; width: 6px; height: 6px; background: #f00; animation: sdp-fall linear infinite; }
@keyframes sdp-fall { to { transform: translateY(100vh) rotate(720deg); } }
`;

  // 3. HTML Fragment
  const htmlContent = `
<?php 
// Variables available: $ops (options array)
$layout_class = 'layout-' . ($ops['layout'] ?? 'split');
?>
<div id="sdp-overlay" class="<?php echo ($ops['animation']); ?>">
    <?php if(isset($ops['show_confetti']) && $ops['show_confetti'] == '1'): ?>
        <div id="sdp-confetti-container" style="position:absolute; inset:0; pointer-events:none; overflow:hidden;"></div>
    <?php endif; ?>

    <div class="sdp-popup <?php echo esc_attr($layout_class); ?>">
        <button class="sdp-close" onclick="SDP.close()">&times;</button>
        
        <?php if($ops['layout'] != 'simple' && $ops['layout'] != 'banner'): ?>
        <div class="sdp-image-wrap">
            <img src="<?php echo esc_url($ops['image_url']); ?>" class="sdp-image" alt="Special Offer">
        </div>
        <?php endif; ?>

        <div class="sdp-content">
            <?php if($ops['layout'] == 'banner'): ?>
                 <!-- Banner Layout HTML -->
                 <div>
                    <h2 class="sdp-headline"><?php echo esc_html($ops['headline']); ?></h2>
                    <p class="sdp-desc"><?php echo esc_html($ops['description']); ?></p>
                 </div>
                 <div style="display:flex; align-items:center;">
                    <?php if(!empty($ops['coupon_code'])): ?>
                    <div class="sdp-coupon-wrapper">
                        <span class="sdp-code"><?php echo esc_html($ops['coupon_code']); ?></span>
                    </div>
                    <?php endif; ?>
                    <a href="#" class="sdp-btn"><?php echo esc_html($ops['button_text']); ?></a>
                 </div>

            <?php else: ?>
                 <!-- Standard Layout HTML -->
                <h2 class="sdp-headline"><?php echo esc_html($ops['headline']); ?></h2>
                <p class="sdp-desc"><?php echo esc_html($ops['description']); ?></p>
                
                <?php if(!empty($ops['coupon_code'])): ?>
                <div class="sdp-coupon-wrapper">
                    <span class="sdp-code"><?php echo esc_html($ops['coupon_code']); ?></span>
                    <button class="sdp-copy" onclick="navigator.clipboard.writeText('<?php echo esc_js($ops['coupon_code']); ?>'); this.innerText='COPIED';">COPY</button>
                </div>
                <?php endif; ?>

                <a href="#" class="sdp-btn"><?php echo esc_html($ops['button_text']); ?></a>
                
                <?php if(!empty($ops['disclaimer'])): ?>
                <p style="font-size: 10px; text-align: center; margin-top: 15px; opacity: 0.5; margin-bottom:0;">
                    <?php echo esc_html($ops['disclaimer']); ?>
                </p>
                <?php endif; ?>
            <?php endif; ?>
        </div>
    </div>
</div>
`;

  // 4. JS Content
  const jsContent = `
const SDP = {
    init: function() {
        const isTestMode = SDPSettings.isTestMode;
        if (!isTestMode && SDP.getCookie(SDPSettings.cookieName)) return;
        if (isTestMode) {
            SDP.show();
            return;
        }
        if (SDPSettings.exitIntent) {
            document.addEventListener('mouseleave', SDP.onExitIntent);
        } else {
            setTimeout(SDP.show, SDPSettings.delay);
        }
    },
    onExitIntent: function(e) {
        if (e.clientY <= 0) {
            SDP.show();
            document.removeEventListener('mouseleave', SDP.onExitIntent);
        }
    },
    show: function() {
        const overlay = document.getElementById('sdp-overlay');
        if(overlay) {
            overlay.classList.add('is-visible');
            if(document.getElementById('sdp-confetti-container')) SDP.startConfetti();
        }
    },
    close: function() {
        const overlay = document.getElementById('sdp-overlay');
        if(overlay) overlay.classList.remove('is-visible');
        if (SDPSettings.oncePerSession && !SDPSettings.isTestMode) {
            SDP.setCookie(SDPSettings.cookieName, 'true', 1);
        }
    },
    setCookie: function(name, value, days) {
        var expires = "";
        if (days) {
            var date = new Date();
            date.setTime(date.getTime() + (days*24*60*60*1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "")  + expires + "; path=/";
    },
    getCookie: function(name) {
        var nameEQ = name + "=";
        var ca = document.cookie.split(';');
        for(var i=0;i < ca.length;i++) {
            var c = ca[i];
            while (c.charAt(0)==' ') c = c.substring(1,c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
        }
        return null;
    },
    startConfetti: function() {
        const container = document.getElementById('sdp-confetti-container');
        if(!container) return;
        const colors = ['#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];
        for(let i=0; i<30; i++) {
            const el = document.createElement('div');
            el.className = 'sdp-confetti';
            el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            el.style.left = Math.random() * 100 + '%';
            el.style.top = '-10px';
            el.style.animationDuration = (Math.random() * 2 + 2) + 's';
            el.style.animationDelay = (Math.random() * 2) + 's';
            container.appendChild(el);
        }
    }
};
document.addEventListener('DOMContentLoaded', SDP.init);
`;

  // 5. Documentation Content
  const docContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Documentation - Smart Event Discount Popup</title>
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 40px 20px; }
        h1 { border-bottom: 2px solid #eee; padding-bottom: 10px; }
        h2 { margin-top: 30px; color: #2c3e50; }
        code { background: #f4f4f4; padding: 2px 5px; border-radius: 3px; font-family: monospace; }
        .note { background: #e8f4f8; padding: 15px; border-left: 4px solid #3498db; margin: 20px 0; }
    </style>
</head>
<body>
    <h1>Smart Event Discount Popup - Documentation</h1>
    <p>Thank you for purchasing Smart Event Discount Popup! This plugin helps you boost sales with high-converting, customizable popups.</p>

    <h2>1. Installation</h2>
    <ol>
        <li>Log in to your WordPress Admin Dashboard.</li>
        <li>Go to <strong>Plugins > Add New</strong>.</li>
        <li>Click <strong>Upload Plugin</strong>.</li>
        <li>Choose the <code>smart-discount-popup.zip</code> file and click <strong>Install Now</strong>.</li>
        <li>Activate the plugin.</li>
    </ol>

    <h2>2. Configuration</h2>
    <p>Once activated, you will see a new menu item called <strong>Smart Popup</strong> in your dashboard sidebar.</p>
    
    <h3>General Settings</h3>
    <ul>
        <li><strong>Enable Popup:</strong> Toggle this to turn the popup on or off globally.</li>
        <li><strong>Layout:</strong> Choose from 4 high-converting layouts (Split, Hero, Minimal, Banner).</li>
    </ul>

    <h3>Design & Content</h3>
    <ul>
        <li><strong>Event Name:</strong> Internal name for your campaign (e.g., "Black Friday").</li>
        <li><strong>Colors:</strong> Customize background, text, and accent colors to match your brand.</li>
        <li><strong>Images:</strong> Paste a URL for your product or event image.</li>
    </ul>

    <h2>3. Testing</h2>
    <div class="note">
        <strong>Important:</strong> The popup has "Once Per Session" logic. To test it repeatedly without clearing cookies, add <code>?sdp_test=1</code> to your URL.
        <br>Example: <code>https://yourwebsite.com/?sdp_test=1</code>
    </div>

    <h2>4. Support</h2>
    <p>If you need help, please contact us via our CodeCanyon profile page.</p>
</body>
</html>
`;

  const files = [
    { name: 'smart-discount-popup.php', content: phpContent, lang: 'php' },
    { name: 'includes/frontend-display.php', content: htmlContent, lang: 'html' },
    { name: 'assets/css/style.css', content: cssContent, lang: 'css' },
    { name: 'assets/js/script.js', content: jsContent, lang: 'javascript' },
    { name: 'documentation.html', content: docContent, lang: 'html' },
  ];

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const folder = zip.folder("smart-discount-popup");
      if (folder) {
        files.forEach(f => folder.file(f.name, f.content));
        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, "smart-discount-popup.zip");
      }
    } catch (err) {
      console.error("Failed to zip", err);
      alert("Failed to generate ZIP file.");
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Generated Plugin Code</h2>
            <p className="text-sm text-gray-500">Includes Banner Layout & Shapes</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="bg-blue-50 p-4 border-b border-blue-100 flex gap-3">
          <Info className="text-blue-600 shrink-0 mt-1" size={20} />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Installation Instructions:</p>
            <ol className="list-decimal pl-4 space-y-1">
               <li>Download the new ZIP file.</li>
               <li>Deactivate and Delete the old version in WordPress.</li>
               <li>Upload and Activate this new version.</li>
               <li>Go to "Smart Popup" settings to try the new "Banner" layout.</li>
            </ol>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="space-y-8">
            {files.map((file) => (
              <div key={file.name} className="border rounded-lg overflow-hidden bg-white shadow-sm">
                <div className="bg-slate-800 px-4 py-2 flex justify-between items-center">
                   <span className="text-sm font-mono text-slate-300">{file.name}</span>
                   <button 
                     onClick={() => navigator.clipboard.writeText(file.content)}
                     className="text-xs text-white hover:text-indigo-300 flex items-center gap-1"
                   >
                     <Copy size={12} /> Copy
                   </button>
                </div>
                <div className="p-4 overflow-x-auto">
                  <pre className="text-xs font-mono text-slate-700 whitespace-pre-wrap max-h-64 overflow-y-auto custom-scrollbar">
                    {file.content}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
            <button 
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium flex items-center gap-2 disabled:opacity-50"
            >
              {isZipping ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
              Download Plugin ZIP
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium"
            >
              Done
            </button>
        </div>
      </div>
    </div>
  );
};

export default CodeExport;
